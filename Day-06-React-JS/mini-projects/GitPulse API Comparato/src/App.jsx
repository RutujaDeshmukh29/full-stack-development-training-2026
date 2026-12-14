import { useState, useEffect, useCallback } from 'react';
import { getDemoBundle, getDemoRepoDeepDive } from './data/demoProfiles';
import {
  fetchDeveloperBundle,
  fetchRepoDeepDive,
  fetchCandidateActivity,
  getStoredGithubToken,
  setStoredGithubToken,
} from './services/githubApi';
import SearchCompareBar from './components/SearchCompareBar';
import BookmarkBar from './components/BookmarkBar';
import ProfileCompareCard from './components/ProfileCompareCard';
import LanguageChart from './components/LanguageChart';
import RepoExplorer from './components/RepoExplorer';
import RecruiterAuditPanel from './components/RecruiterAuditPanel';
import RepoDeepDiveModal from './components/RepoDeepDiveModal';
import './styles/gitpulse.css';

const BOOKMARKS_STORAGE_KEY = 'gitpulse_bookmarks_v1';
const THEME_STORAGE_KEY = 'gitpulse_theme_v1';

function loadInitialBookmarks() {
  try {
    const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [userAInput, setUserAInput] = useState('');
  const [userBInput, setUserBInput] = useState('');
  const [bundleA, setBundleA] = useState(null);
  const [bundleB, setBundleB] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [rateLimitHit, setRateLimitHit] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [hasToken, setHasToken] = useState(() => Boolean(getStoredGithubToken()));
  const [bookmarks, setBookmarks] = useState(loadInitialBookmarks);
  const [theme, setTheme] = useState(loadInitialTheme);
  const [workspaceMode, setWorkspaceMode] = useState('compare');
  const [auditedSlot, setAuditedSlot] = useState('A');
  const [recruiterRepoScope, setRecruiterRepoScope] = useState('candidate');
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [repoDeepDive, setRepoDeepDive] = useState(null);
  const [repoLoading, setRepoLoading] = useState(false);
  const [repoError, setRepoError] = useState(null);
  const [compareQuery, setCompareQuery] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [bookmarks]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let rafId = null;
    let lastTarget = null;
    let clientX = 0;
    let clientY = 0;

    const updateSpotlight = () => {
      rafId = null;
      if (!lastTarget || !lastTarget.isConnected) return;
      const rect = lastTarget.getBoundingClientRect();
      lastTarget.style.setProperty('--mx', `${Math.round(clientX - rect.left)}px`);
      lastTarget.style.setProperty('--my', `${Math.round(clientY - rect.top)}px`);
    };

    const handlePointerMove = (event) => {
      const card = event.target?.closest?.(
        '.profile-card, .repo-card, .search-shell, .chart-panel, .recruiter-panel, .quick-repo-card, .metric-tile, .recruiter-kpi-tile',
      );
      if (!card) return;
      lastTarget = card;
      clientX = event.clientX;
      clientY = event.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(updateSpotlight);
      }
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!compareQuery) {
      return undefined;
    }

    const controller = new AbortController();
    let isCurrent = true;

    async function runFetch() {
      const nameA = compareQuery.userA.trim();
      const nameB = compareQuery.userB.trim();
      if (!nameA && !nameB) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      setRateLimitHit(false);

      if (compareQuery.useDemo) {
        const snapA = nameA ? getDemoBundle(nameA) : null;
        const snapB = nameB ? getDemoBundle(nameB) : null;
        if (!isCurrent) return;

        const missing = [nameA && !snapA && nameA, nameB && !snapB && nameB].filter(Boolean);
        setBundleA(snapA);
        setBundleB(snapB);
        if (snapA && !snapB) setAuditedSlot('A');
        if (!snapA && snapB) setAuditedSlot('B');

        if (missing.length > 0) {
          setError(
            `Offline demo snapshot not found for: ${missing.join(', ')}. Switch back to Live GitHub API to query any public profile.`,
          );
        }
        setLoading(false);
        return;
      }

      try {
        const fetchOpts = {
          forceRefresh: Boolean(compareQuery.forceRefresh),
          includeEvents: workspaceMode === 'recruiter',
        };
        const [nextA, nextB] = await Promise.all([
          nameA ? fetchDeveloperBundle(nameA, controller.signal, fetchOpts) : Promise.resolve(null),
          nameB ? fetchDeveloperBundle(nameB, controller.signal, fetchOpts) : Promise.resolve(null),
        ]);
        if (!isCurrent) return;
        setBundleA(nextA);
        setBundleB(nextB);
        if (nextA && !nextB) setAuditedSlot('A');
        if (!nextA && nextB) setAuditedSlot('B');
      } catch (err) {
        if (!isCurrent || err?.name === 'AbortError') return;

        if (err?.isRateLimit) {
          setRateLimitHit(true);
          setError(
            err.message ||
              'GitHub API rate limit reached. Please wait a moment or toggle Offline Demo Snapshots explicitly.',
          );
        } else {
          setError(err?.message || 'Unable to fetch GitHub telemetry right now.');
        }
      } finally {
        if (isCurrent) {
          setLoading(false);
        }
      }
    }

    runFetch();

    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [compareQuery]);

  useEffect(() => {
    if (!selectedRepo) {
      setRepoDeepDive(null);
      setRepoLoading(false);
      setRepoError(null);
      return undefined;
    }

    const controller = new AbortController();
    let isCurrent = true;

    const slotBundle =
      selectedRepo._slot === 'B'
        ? bundleB
        : selectedRepo._slot === 'A'
          ? bundleA
          : null;
    const owner =
      selectedRepo._ownerLogin ||
      selectedRepo.owner?.login ||
      slotBundle?.profile?.login ||
      '';
    const repoName = selectedRepo.name || '';
    const isDemoSource = Boolean(
      demoMode ||
        slotBundle?.isDemo ||
        (!slotBundle && (bundleA?.isDemo || bundleB?.isDemo)),
    );

    async function loadDeepDive() {
      setRepoLoading(true);
      setRepoError(null);

      if (isDemoSource) {
        const demoDive = getDemoRepoDeepDive(owner, repoName, selectedRepo);
        if (!isCurrent) return;
        setRepoDeepDive(demoDive);
        setRepoLoading(false);
        return;
      }

      try {
        const liveDive = await fetchRepoDeepDive(
          owner,
          repoName,
          selectedRepo,
          controller.signal,
          false,
        );
        if (!isCurrent) return;
        setRepoDeepDive(liveDive);
      } catch (err) {
        if (!isCurrent || err?.name === 'AbortError') return;
        const fallbackDive = getDemoRepoDeepDive(owner, repoName, selectedRepo);
        setRepoDeepDive(fallbackDive);
        setRepoError(
          err?.isRateLimit
            ? 'GitHub API rate limit reached for live repo telemetry — showing synthesized offline snapshot.'
            : 'Live README or commit telemetry was unavailable — showing synthesized repository brief.',
        );
      } finally {
        if (isCurrent) {
          setRepoLoading(false);
        }
      }
    }

    loadDeepDive();

    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [selectedRepo, demoMode, bundleA, bundleB]);

  const triggerCompare = useCallback(
    (nextA, nextB, useDemoOverride = demoMode, forceRefresh = false) => {
      const cleanA = (nextA ?? userAInput).trim();
      const cleanB = (nextB ?? userBInput).trim();
      if (!cleanA && !cleanB) return;

      setSelectedRepo(null);
      setCompareQuery((prev) => ({
        userA: cleanA,
        userB: cleanB,
        useDemo: useDemoOverride,
        forceRefresh,
        nonce: (prev?.nonce || 0) + 1,
      }));
    },
    [userAInput, userBInput, demoMode],
  );

  const handleCompareSubmit = useCallback(() => {
    triggerCompare(userAInput, userBInput, demoMode, false);
  }, [triggerCompare, userAInput, userBInput, demoMode]);

  const handleRefresh = useCallback(() => {
    triggerCompare(userAInput, userBInput, false, true);
  }, [triggerCompare, userAInput, userBInput]);

  const handleSaveToken = useCallback(
    (token) => {
      setStoredGithubToken(token);
      setHasToken(Boolean(token));
      setError(null);
      setRateLimitHit(false);
      if ((userAInput.trim() || userBInput.trim()) && !demoMode) {
        triggerCompare(userAInput, userBInput, false, true);
      }
    },
    [userAInput, userBInput, demoMode, triggerCompare],
  );

  const handleSwap = useCallback(() => {
    const nextA = userBInput;
    const nextB = userAInput;
    setUserAInput(nextA);
    setUserBInput(nextB);

    if (bundleA || bundleB) {
      setBundleA(bundleB);
      setBundleB(bundleA);
      setAuditedSlot((prev) => (prev === 'A' ? 'B' : 'A'));
    } else if (nextA.trim() || nextB.trim()) {
      triggerCompare(nextA, nextB, demoMode);
    }
  }, [userAInput, userBInput, bundleA, bundleB, triggerCompare, demoMode]);

  const handleToggleDemoMode = useCallback(() => {
    setDemoMode((prev) => {
      const next = !prev;
      if (userAInput.trim() || userBInput.trim()) {
        triggerCompare(userAInput, userBInput, next);
      }
      return next;
    });
  }, [triggerCompare, userAInput, userBInput]);

  const handleSwitchToDemoSnapshots = useCallback(() => {
    setDemoMode(true);
    if (userAInput.trim() || userBInput.trim()) {
      triggerCompare(userAInput, userBInput, true);
    } else {
      setError(null);
    }
  }, [userAInput, userBInput, triggerCompare]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleToggleBookmark = useCallback((profile) => {
    const login = profile?.login;
    if (!login) return;
    const norm = login.toLowerCase();

    setBookmarks((prev) => {
      const exists = prev.some((item) => {
        const itemLogin = typeof item === 'string' ? item : item?.login || '';
        return itemLogin.toLowerCase() === norm;
      });
      if (exists) {
        return prev.filter((item) => {
          const itemLogin = typeof item === 'string' ? item : item?.login || '';
          return itemLogin.toLowerCase() !== norm;
        });
      }
      return [{ login, avatar_url: profile.avatar_url || '' }, ...prev];
    });
  }, []);

  const handleSelectBookmark = useCallback(
    (login) => {
      if (!login) return;
      const norm = login.toLowerCase();
      if (userAInput.trim().toLowerCase() === norm || userBInput.trim().toLowerCase() === norm) {
        return;
      }
      if (!userAInput.trim()) {
        setUserAInput(login);
        triggerCompare(login, userBInput, demoMode);
      } else {
        setUserBInput(login);
        triggerCompare(userAInput, login, demoMode);
      }
    },
    [userAInput, userBInput, triggerCompare, demoMode],
  );

  const handleRemoveBookmark = useCallback((login) => {
    if (!login) return;
    const norm = login.toLowerCase();
    setBookmarks((prev) =>
      prev.filter((item) => {
        const itemLogin = typeof item === 'string' ? item : item?.login || '';
        return itemLogin.toLowerCase() !== norm;
      }),
    );
  }, []);

  const isUserBookmarked = (login) => {
    if (!login) return false;
    const norm = login.toLowerCase();
    return bookmarks.some((item) => {
      const itemLogin = typeof item === 'string' ? item : item?.login || '';
      return itemLogin.toLowerCase() === norm;
    });
  };

  const handleInspectCandidate = useCallback((slotKey) => {
    const nextSlot = slotKey === 'B' ? 'B' : 'A';
    setAuditedSlot(nextSlot);
    setRecruiterRepoScope('candidate');
    setWorkspaceMode('recruiter');
  }, []);

  const handleSelectAuditedSlot = useCallback((slotKey) => {
    const nextSlot = slotKey === 'B' ? 'B' : 'A';
    setAuditedSlot(nextSlot);
    setRecruiterRepoScope('candidate');
  }, []);

  const handleSelectRepo = useCallback((repo) => {
    if (!repo) return;
    setSelectedRepo(repo);
  }, []);

  const handleCloseRepoModal = useCallback(() => {
    setSelectedRepo(null);
  }, []);

  const auditedBundle = auditedSlot === 'B' ? bundleB : bundleA;

  // Lazy-fetch /events/public only when entering Recruiter Candidate Audit
  useEffect(() => {
    if (
      workspaceMode !== 'recruiter' ||
      !auditedBundle ||
      auditedBundle.isDemo ||
      auditedBundle.eventsLoaded ||
      !auditedBundle.profile?.login
    ) {
      return undefined;
    }

    const controller = new AbortController();
    let isCurrent = true;
    const slotAtStart = auditedSlot;
    const login = auditedBundle.profile.login;
    const repos = auditedBundle.repos || [];

    fetchCandidateActivity(login, controller.signal, repos)
      .then((activity) => {
        if (!isCurrent) return;
        const setter = slotAtStart === 'B' ? setBundleB : setBundleA;
        setter((prev) => {
          if (!prev || prev.profile?.login?.toLowerCase() !== login.toLowerCase()) {
            return prev;
          }
          return { ...prev, activity, eventsLoaded: true };
        });
      })
      .catch(() => {
        // Activity enrichment is optional; repo-derived recency already renders
      });

    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [workspaceMode, auditedSlot, auditedBundle]);

  const auditedLogin = auditedBundle?.profile?.login || `Dev ${auditedSlot}`;
  const repoForcedOwner =
    workspaceMode === 'recruiter'
      ? recruiterRepoScope === 'all'
        ? 'all'
        : auditedSlot
      : 'all';

  const opponentStatsA = bundleB?.stats
    ? {
        ...bundleB.stats,
        followers: bundleB.profile?.followers,
        public_repos: bundleB.profile?.public_repos,
      }
    : null;

  const opponentStatsB = bundleA?.stats
    ? {
        ...bundleA.stats,
        followers: bundleA.profile?.followers,
        public_repos: bundleA.profile?.public_repos,
      }
    : null;

  return (
    <div className="app-shell">
      <div className="ambient-glow ambient-glow-a" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-b" aria-hidden="true" />

      <div className="app-container">
        <SearchCompareBar
          userAInput={userAInput}
          userBInput={userBInput}
          onChangeA={setUserAInput}
          onChangeB={setUserBInput}
          onCompare={handleCompareSubmit}
          onRefresh={handleRefresh}
          canRefresh={Boolean(bundleA || bundleB)}
          onSwap={handleSwap}
          loading={loading}
          presets={[]}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          demoMode={demoMode}
          onToggleDemoMode={handleToggleDemoMode}
          hasToken={hasToken}
          onSaveToken={handleSaveToken}
        />

        <BookmarkBar
          bookmarks={bookmarks}
          onSelectBookmark={handleSelectBookmark}
          onRemoveBookmark={handleRemoveBookmark}
          activeA={bundleA?.profile?.login || userAInput}
          activeB={bundleB?.profile?.login || userBInput}
        />

        {error && (
          <div
            className={`status-banner ${rateLimitHit ? 'status-banner-warn' : 'status-banner-error'}`}
            role="status"
          >
            <div className="status-banner-copy">
              <span className="status-banner-tag">
                {rateLimitHit ? 'Rate-Limit Fallback' : 'Notice'}
              </span>
              <p>{error}</p>
            </div>
            <div className="status-banner-actions">
              {!demoMode && (
                <button
                  type="button"
                  className="banner-cta-btn"
                  onClick={handleSwitchToDemoSnapshots}
                >
                  Switch to Offline Demo Snapshots
                </button>
              )}
              <button
                type="button"
                className="banner-dismiss-btn"
                onClick={() => setError(null)}
                aria-label="Dismiss message"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <main className="main-content">
          <div className="workspace-switcher-bar glass-panel">
            <div className="workspace-mode-tabs" role="tablist" aria-label="Workspace view mode">
              <button
                type="button"
                role="tab"
                aria-selected={workspaceMode === 'compare'}
                className={`workspace-mode-tab ${workspaceMode === 'compare' ? 'active' : ''}`}
                onClick={() => setWorkspaceMode('compare')}
              >
                Compare Developers
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={workspaceMode === 'recruiter'}
                className={`workspace-mode-tab ${workspaceMode === 'recruiter' ? 'active' : ''}`}
                onClick={() => {
                  setRecruiterRepoScope('candidate');
                  setWorkspaceMode('recruiter');
                }}
              >
                Recruiter Candidate Audit
              </button>
            </div>

            <div className="workspace-mode-meta">
              {workspaceMode === 'recruiter' && auditedBundle?.profile ? (
                <>
                  <span className="workspace-context-pill">
                    Auditing Dev {auditedSlot}: @{auditedLogin}
                  </span>
                  <button
                    type="button"
                    className="repo-reset-btn"
                    onClick={() =>
                      setRecruiterRepoScope((prev) => (prev === 'all' ? 'candidate' : 'all'))
                    }
                  >
                    {recruiterRepoScope === 'all'
                      ? `Filter to @${auditedLogin} Repos`
                      : 'Show All Candidate Repos'}
                  </button>
                </>
              ) : (
                <span>Click any repository card below to inspect workflow &amp; README brief</span>
              )}
            </div>
          </div>

          {!loading && !bundleA && !bundleB ? (
            <section className="empty-workspace-card glass-panel" aria-label="Getting started">
              <span className="section-kicker">Live GitHub Telemetry</span>
              <h2>Enter GitHub Profile IDs to Analyze</h2>
              <p>
                Enter one GitHub username in <strong>Developer A</strong> for a fast Recruiter Candidate Audit, or enter two usernames in <strong>Developer A</strong> &amp; <strong>Developer B</strong> to compare impact scores, commit activity, languages, and deep-dive repository workflows live.
              </p>
            </section>
          ) : workspaceMode === 'compare' ? (
            <>
              <section className="compare-grid" aria-label="Developer comparison cards">
                <ProfileCompareCard
                  slot="A"
                  bundle={bundleA}
                  opponentStats={opponentStatsA}
                  loading={loading}
                  isBookmarked={isUserBookmarked(bundleA?.profile?.login)}
                  onToggleBookmark={handleToggleBookmark}
                  onInspectCandidate={handleInspectCandidate}
                  isAudited={workspaceMode === 'recruiter' && auditedSlot === 'A'}
                />
                <ProfileCompareCard
                  slot="B"
                  bundle={bundleB}
                  opponentStats={opponentStatsB}
                  loading={loading}
                  isBookmarked={isUserBookmarked(bundleB?.profile?.login)}
                  onToggleBookmark={handleToggleBookmark}
                  onInspectCandidate={handleInspectCandidate}
                  isAudited={workspaceMode === 'recruiter' && auditedSlot === 'B'}
                />
              </section>

              {!loading && (bundleA || bundleB) && (
                <>
                  {bundleA && bundleB && <LanguageChart bundleA={bundleA} bundleB={bundleB} />}
                  <RepoExplorer
                    bundleA={bundleA}
                    bundleB={bundleB}
                    forcedOwner={repoForcedOwner}
                    onSelectRepo={handleSelectRepo}
                  />
                </>
              )}
            </>
          ) : loading ? (
            <section className="compare-grid" aria-label="Loading candidate audit">
              <ProfileCompareCard slot="A" loading />
              <ProfileCompareCard slot="B" loading />
            </section>
          ) : (
            (bundleA || bundleB) && (
              <>
                <RecruiterAuditPanel
                  bundleA={bundleA}
                  bundleB={bundleB}
                  selectedSlot={auditedSlot}
                  onSelectSlot={handleSelectAuditedSlot}
                  onSelectRepo={handleSelectRepo}
                />
                <RepoExplorer
                  bundleA={bundleA}
                  bundleB={bundleB}
                  forcedOwner={repoForcedOwner}
                  onSelectRepo={handleSelectRepo}
                />
              </>
            )
          )}
        </main>

        <RepoDeepDiveModal
          repo={selectedRepo}
          deepDive={repoDeepDive}
          loading={repoLoading}
          error={repoError}
          onClose={handleCloseRepoModal}
        />

        <footer className="app-footer">
          <span>
            GitPulse API Comparator • React 19 + GitHub REST API v3
            {demoMode || bundleA?.isDemo || bundleB?.isDemo ? ' • Offline Demo Snapshot Active' : ''}
          </span>
          <span>Built by Rutuja Deshmukh</span>
        </footer>
      </div>
    </div>
  );
}
