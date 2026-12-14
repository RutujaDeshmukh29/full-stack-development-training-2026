import { getLanguageColor } from '../services/githubApi';

function formatCompact(value) {
  const num = Number(value) || 0;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  return num.toLocaleString();
}

function formatDate(isoString) {
  if (!isoString) return 'No recent push';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'No recent push';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getActivitySlug(level) {
  return String(level || 'consistent')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function buildExecutiveSummary(bundle, stats, activity, topRepos) {
  const profile = bundle.profile || {};
  const displayName = profile.name || `@${profile.login}`;
  const archetypes = Array.isArray(stats.projectArchetypes) ? stats.projectArchetypes : [];
  const topLanguages = Array.isArray(stats.topLanguages) ? stats.topLanguages : [];

  const archetypeText =
    archetypes.length >= 2
      ? `${archetypes[0].label} (${archetypes[0].percent}%) and ${archetypes[1].label} (${archetypes[1].percent}%)`
      : archetypes.length === 1
        ? `${archetypes[0].label} (${archetypes[0].percent}%)`
        : 'diverse software engineering projects';

  const flagship = topRepos[0];
  const flagshipText = flagship
    ? `, highlighted by ${flagship.name} (${formatCompact(flagship.stargazers_count)}★)`
    : '';

  const langText =
    topLanguages.length > 0
      ? topLanguages
          .slice(0, 3)
          .map((lang) => `${lang.name} (${lang.percent}%)`)
          .join(', ')
      : 'general-purpose tooling';

  const commitCount = Number(activity.recentCommitCount) || 0;
  const active90d = Number(activity.activeRepos90d) || 0;
  const originalCount = Number(stats.originalCount) || 0;
  const forkedCount = Number(stats.forkedCount) || 0;
  const totalRepos = originalCount + forkedCount;
  const originalPct = totalRepos > 0 ? Math.round((originalCount / totalRepos) * 100) : 100;
  const activityLabel = activity.activityLevel || 'Consistent';

  return (
    `${displayName} focuses on ${archetypeText}${flagshipText}. ` +
    `Primary applied stack spans ${langText}, with ${originalCount} original repositories (${originalPct}% original work). ` +
    `Activity signal is ${activityLabel} with ${commitCount} recent commits across ${active90d} repositories updated in the last 90 days.`
  );
}

function getLatestPushFallback(repos) {
  if (!Array.isArray(repos) || repos.length === 0) return null;
  let latest = null;
  let latestMs = 0;
  for (const repo of repos) {
    const raw = repo?.pushed_at || repo?.updated_at;
    if (!raw) continue;
    const ms = new Date(raw).getTime();
    if (!Number.isNaN(ms) && ms > latestMs) {
      latestMs = ms;
      latest = raw;
    }
  }
  return latest;
}

export default function RecruiterAuditPanel({
  bundleA,
  bundleB,
  selectedSlot = 'A',
  onSelectSlot,
  onSelectRepo,
}) {
  const activeSlot = selectedSlot === 'B' ? 'B' : 'A';
  const bundle = activeSlot === 'B' ? bundleB : bundleA;

  if (!bundleA && !bundleB) {
    return null;
  }

  const slotClass = activeSlot === 'B' ? 'slot-b' : 'slot-a';
  const loginA = bundleA?.profile?.login || 'Dev A';
  const loginB = bundleB?.profile?.login || 'Dev B';

  const renderCandidateSwitcher = () => (
    <div className="candidate-switcher" role="tablist" aria-label="Switch audited candidate">
      <button
        type="button"
        role="tab"
        aria-selected={activeSlot === 'A'}
        className={`candidate-tab candidate-tab-a ${activeSlot === 'A' ? 'active' : ''}`}
        onClick={() => onSelectSlot?.('A')}
        disabled={!bundleA}
      >
        <span className="slot-dot slot-dot-a" aria-hidden="true" />
        <span>Dev A</span>
        <span className="candidate-tab-handle">@{loginA}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeSlot === 'B'}
        className={`candidate-tab candidate-tab-b ${activeSlot === 'B' ? 'active' : ''}`}
        onClick={() => onSelectSlot?.('B')}
        disabled={!bundleB}
      >
        <span className="slot-dot slot-dot-b" aria-hidden="true" />
        <span>Dev B</span>
        <span className="candidate-tab-handle">@{loginB}</span>
      </button>
    </div>
  );

  if (!bundle || !bundle.profile) {
    return (
      <section className={`recruiter-panel glass-panel ${slotClass}`} aria-label="Recruiter Candidate Audit">
        <div className="recruiter-topbar">
          <div>
            <span className="section-kicker">Recruiter Context</span>
            <h2 className="section-title">Candidate Engineering Audit</h2>
          </div>
          {renderCandidateSwitcher()}
        </div>
        <p className="recruiter-empty-copy">
          Select or load a developer profile in slot {activeSlot} to inspect hiring telemetry.
        </p>
      </section>
    );
  }

  const { profile, repos = [], stats = {}, activity = {}, isDemo = false } = bundle;
  const topLanguages = Array.isArray(stats.topLanguages) ? stats.topLanguages : [];
  const projectArchetypes = Array.isArray(stats.projectArchetypes) ? stats.projectArchetypes : [];
  const recentHighlights = Array.isArray(activity.recentHighlights) ? activity.recentHighlights : [];
  const activityLevel = activity.activityLevel || 'Consistent';
  const activitySlug = getActivitySlug(activityLevel);
  const latestPushDate = activity.latestPushDate || getLatestPushFallback(repos);

  const topRepos = [...repos]
    .sort((a, b) => {
      const aFork = Boolean(a?.fork);
      const bFork = Boolean(b?.fork);
      if (aFork !== bFork) return aFork ? 1 : -1;
      const starDiff = (Number(b?.stargazers_count) || 0) - (Number(a?.stargazers_count) || 0);
      if (starDiff !== 0) return starDiff;
      return (Number(b?.forks_count) || 0) - (Number(a?.forks_count) || 0);
    })
    .slice(0, 4);

  const executiveSummary = buildExecutiveSummary(bundle, stats, activity, topRepos);

  const kpis = [
    {
      key: 'commits',
      label: 'Recent Commits',
      value: formatCompact(activity.recentCommitCount ?? 0),
      hint: 'From latest public push stream',
    },
    {
      key: 'pushes',
      label: 'Push Events',
      value: formatCompact(activity.recentPushCount ?? 0),
      hint: 'Recent delivery cadence',
    },
    {
      key: 'active90d',
      label: 'Active Repos (90d)',
      value: formatCompact(activity.activeRepos90d ?? 0),
      hint: 'Updated within 90 days',
    },
    {
      key: 'ownership',
      label: 'Original vs Forked',
      value: `${stats.originalCount ?? 0} / ${stats.forkedCount ?? 0}`,
      hint: 'Authored vs forked repos',
    },
    {
      key: 'latestPush',
      label: 'Latest Push Date',
      value: formatDate(latestPushDate),
      hint: 'Most recent recorded activity',
    },
  ];

  return (
    <section className={`recruiter-panel glass-panel ${slotClass}`} aria-label="Recruiter Candidate Audit">
      <div className="recruiter-topbar">
        <div>
          <span className="section-kicker">Recruiter Candidate Audit</span>
          <h2 className="section-title">Engineering Signal &amp; Project Portfolio</h2>
        </div>
        {renderCandidateSwitcher()}
      </div>

      <header className="recruiter-header">
        <div className="recruiter-identity">
          <img
            src={profile.avatar_url}
            alt={profile.name || profile.login}
            className="recruiter-avatar"
          />
          <div className="recruiter-identity-copy">
            <div className="recruiter-name-row">
              <h3 className="recruiter-name">{profile.name || profile.login}</h3>
              <span className={`slot-badge ${slotClass}`}>DEV {activeSlot}</span>
              {isDemo && <span className="demo-badge">Demo Snapshot</span>}
              <span className={`activity-badge activity-${activitySlug}`}>{activityLevel}</span>
            </div>
            <div className="recruiter-subline">
              <a
                href={profile.html_url || `https://github.com/${profile.login}`}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-login"
              >
                @{profile.login}
              </a>
              {profile.company && <span className="recruiter-meta-item">{profile.company}</span>}
              {profile.location && <span className="recruiter-meta-item">{profile.location}</span>}
            </div>
            {profile.bio && <p className="recruiter-bio">{profile.bio}</p>}
          </div>
        </div>

        <div className="recruiter-score-box">
          <span className="recruiter-score-label">Impact Score</span>
          <div className="recruiter-score-value">
            <span>{stats.score ?? 0}</span>
            <span className="metric-suffix">/100</span>
          </div>
          <span className="recruiter-score-sub">
            {formatCompact(stats.totalStars ?? 0)} total stars · {formatCompact(profile.followers ?? 0)} followers
          </span>
        </div>
      </header>

      <div className="recruiter-kpi-row" role="list" aria-label="Commit and activity telemetry">
        {kpis.map((kpi) => (
          <div key={kpi.key} className="recruiter-kpi-card" role="listitem">
            <span className="recruiter-kpi-label">{kpi.label}</span>
            <strong className="recruiter-kpi-value">{kpi.value}</strong>
            <span className="recruiter-kpi-hint">{kpi.hint}</span>
          </div>
        ))}
      </div>

      <div className="executive-summary-box">
        <div className="executive-summary-head">
          <span className="executive-summary-kicker">Recruiter Executive Summary</span>
          {otherSlotAvailable(activeSlot, bundleA, bundleB) && (
            <button
              type="button"
              className="recruiter-quick-switch-btn"
              onClick={() => onSelectSlot?.(activeSlot === 'A' ? 'B' : 'A')}
            >
              Switch to Dev {activeSlot === 'A' ? 'B' : 'A'} →
            </button>
          )}
        </div>
        <p className="executive-summary-copy">{executiveSummary}</p>
        {recentHighlights.length > 0 && (
          <ul className="executive-highlights">
            {recentHighlights.slice(0, 3).map((item, idx) => (
              <li key={`${idx}-${item}`} className="executive-highlight-chip">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="recruiter-analytics-grid">
        <div className="recruiter-subpanel">
          <div className="recruiter-subpanel-head">
            <h4 className="recruiter-subpanel-title">Project Archetypes Built</h4>
            <span className="recruiter-subpanel-meta">Domain classification</span>
          </div>
          {projectArchetypes.length === 0 ? (
            <p className="recruiter-empty-inline">No project archetype breakdown available.</p>
          ) : (
            <ul className="archetype-list">
              {projectArchetypes.map((arch) => {
                const pct = Math.max(0, Math.min(100, Number(arch.percent) || 0));
                return (
                  <li key={arch.label} className="archetype-item">
                    <div className="archetype-item-top">
                      <span className="archetype-label">{arch.label}</span>
                      <span className="archetype-stats">
                        <span className="archetype-count">{arch.count} repos</span>
                        <span className="archetype-pct">{pct}%</span>
                      </span>
                    </div>
                    <div className="archetype-track">
                      <div className="archetype-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="recruiter-subpanel">
          <div className="recruiter-subpanel-head">
            <h4 className="recruiter-subpanel-title">Languages Learned &amp; Stack</h4>
            <span className="recruiter-subpanel-meta">Primary repository share</span>
          </div>
          {topLanguages.length === 0 ? (
            <p className="recruiter-empty-inline">No primary languages detected.</p>
          ) : (
            <div className="recruiter-lang-list">
              {topLanguages.map((lang) => {
                const color = lang.color || getLanguageColor(lang.name);
                const pct = Math.max(0, Math.min(100, Number(lang.percent) || 0));
                return (
                  <div key={lang.name} className="recruiter-lang-pill-row">
                    <div className="recruiter-lang-meta">
                      <span className="recruiter-lang-pill">
                        <span
                          className="lang-dot"
                          style={{ backgroundColor: color }}
                          aria-hidden="true"
                        />
                        <span>{lang.name}</span>
                      </span>
                      <span className="recruiter-lang-numbers">
                        {lang.count} repos · <strong>{pct}%</strong>
                      </span>
                    </div>
                    <div className="lang-track">
                      <div
                        className="lang-fill"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="recruiter-quick-repos">
        <div className="recruiter-subpanel-head">
          <h4 className="recruiter-subpanel-title">Top Repositories Quick-Audit</h4>
          <span className="recruiter-subpanel-meta">
            Click any flagship project to inspect architecture, stack &amp; commits
          </span>
        </div>

        {topRepos.length === 0 ? (
          <p className="recruiter-empty-inline">No public repositories found for this candidate.</p>
        ) : (
          <div className="quick-repo-grid">
            {topRepos.map((repo) => {
              const langColor = getLanguageColor(repo.language);
              const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [];
              return (
                <button
                  key={repo.id || repo.name}
                  type="button"
                  className="quick-repo-card"
                  onClick={() =>
                    onSelectRepo?.({
                      ...repo,
                      _slot: activeSlot,
                      _ownerLogin: profile.login,
                    })
                  }
                >
                  <div className="quick-repo-top">
                    <span className="quick-repo-name">{repo.name}</span>
                    {repo.fork ? (
                      <span className="repo-fork-badge">Fork</span>
                    ) : (
                      <span className="quick-repo-origin">Original</span>
                    )}
                  </div>
                  <p className="quick-repo-desc">
                    {repo.description || 'No description provided for this repository.'}
                  </p>
                  {topics.length > 0 && (
                    <div className="repo-topics">
                      {topics.map((topic) => (
                        <span key={topic} className="repo-topic-chip">
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="quick-repo-footer">
                    <span className="repo-lang">
                      <span
                        className="lang-dot"
                        style={{ backgroundColor: langColor }}
                        aria-hidden="true"
                      />
                      {repo.language || 'Plain'}
                    </span>
                    <span className="quick-repo-metrics">
                      ★ {formatCompact(repo.stargazers_count)} · ⑂ {formatCompact(repo.forks_count)}
                    </span>
                  </div>
                  <span className="quick-repo-cta">Inspect Implementation →</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function otherSlotAvailable(activeSlot, bundleA, bundleB) {
  return activeSlot === 'A' ? Boolean(bundleB?.profile) : Boolean(bundleA?.profile);
}
