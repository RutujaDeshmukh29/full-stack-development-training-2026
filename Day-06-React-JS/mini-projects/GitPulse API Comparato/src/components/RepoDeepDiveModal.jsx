import { useEffect, useState } from 'react';
import { getLanguageColor } from '../services/githubApi';

function formatCompact(value) {
  const num = Number(value) || 0;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  return num.toLocaleString();
}

function formatDate(isoString) {
  if (!isoString) return 'Unknown date';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Unknown date';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function normalizeUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default function RepoDeepDiveModal({
  repo,
  deepDive,
  loading = false,
  error = null,
  onClose,
}) {
  const [readmeOpen, setReadmeOpen] = useState(true);

  useEffect(() => {
    if (!repo) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [repo, onClose]);

  if (!repo) {
    return null;
  }

  const ownerLogin = repo._ownerLogin || repo.owner?.login || '';
  const fullName = repo.full_name || (ownerLogin ? `${ownerLogin}/${repo.name}` : repo.name);
  const githubUrl = repo.html_url || (fullName ? `https://github.com/${fullName}` : '#');

  const implementation = deepDive?.implementation || {};
  const languages = Array.isArray(implementation.languages) ? implementation.languages : [];
  const fallbackLanguages =
    languages.length === 0 && repo.language
      ? [{ name: repo.language, percent: 100, color: getLanguageColor(repo.language) }]
      : languages;

  const topics = Array.isArray(implementation.topics)
    ? implementation.topics
    : Array.isArray(repo.topics)
      ? repo.topics
      : [];

  const spdxId = repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION'
    ? repo.license.spdx_id
    : null;
  const licenseName =
    implementation.license ||
    spdxId ||
    repo.license?.name ||
    'No License Specified';

  const homepageUrl = normalizeUrl(implementation.homepage || repo.homepage);
  const howItWorks = Array.isArray(deepDive?.howItWorks) ? deepDive.howItWorks : [];
  const recentCommits = Array.isArray(deepDive?.recentCommits) ? deepDive.recentCommits : [];
  const readmeExcerpt = deepDive?.readmeExcerpt || '';

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        key={fullName}
        className="repo-modal glass-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="repo-modal-title"
      >
        <div className="repo-modal-header">
          <div className="repo-modal-title-block">
            <div className="repo-modal-badges">
              {repo._slot && (
                <span className={`slot-badge ${repo._slot === 'B' ? 'slot-b' : 'slot-a'}`}>
                  DEV {repo._slot}
                </span>
              )}
              {deepDive?.source === 'demo' && <span className="demo-badge">Demo Snapshot</span>}
              {(implementation.isFork ?? repo.fork) && <span className="repo-fork-badge">Fork</span>}
            </div>
            <h2 id="repo-modal-title" className="repo-modal-title">
              {fullName}
            </h2>
            <div className="repo-modal-meta-strip">
              <span className="repo-modal-stat" title="Stars">
                ★ {formatCompact(repo.stargazers_count)} stars
              </span>
              <span className="repo-modal-stat" title="Forks">
                ⑂ {formatCompact(repo.forks_count)} forks
              </span>
              <span className="repo-modal-stat" title="License">
                ⚖ {licenseName}
              </span>
              {homepageUrl && (
                <a
                  href={homepageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-modal-homepage"
                >
                  Live Demo / Docs ↗
                </a>
              )}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-modal-github-link"
              >
                Open on GitHub ↗
              </a>
            </div>
          </div>

          <button
            type="button"
            className="repo-modal-close"
            onClick={() => onClose?.()}
            aria-label="Close repository deep dive"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="repo-modal-notice" role="status">
            {error}
          </div>
        )}

        {loading ? (
          <div className="repo-modal-skeleton" aria-busy="true" aria-label="Loading repository deep dive">
            <div className="skeleton-line skeleton-line-lg shimmer" />
            <div className="skeleton-line skeleton-line-md shimmer" />
            <div className="repo-modal-skeleton-grid">
              <div className="skeleton-box shimmer" />
              <div className="skeleton-box shimmer" />
            </div>
            <div className="skeleton-line skeleton-line-lg shimmer" />
            <div className="skeleton-line skeleton-line-sm shimmer" />
          </div>
        ) : deepDive ? (
          <div className="repo-modal-body">
            <section className="repo-modal-section">
              <h3 className="repo-modal-section-title">Project Idea &amp; Problem Solved</h3>
              <p className="repo-modal-idea">
                {deepDive.idea || repo.description || 'No project overview available.'}
              </p>
            </section>

            <section className="repo-modal-section">
              <h3 className="repo-modal-section-title">How It Works &amp; Workflow</h3>
              {howItWorks.length > 0 ? (
                <ul className="workflow-steps">
                  {howItWorks.map((step, index) => (
                    <li key={`${index}-${step.slice(0, 24)}`} className="workflow-step-item">
                      <span className="workflow-step-index">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="repo-modal-muted">
                  Workflow details were not explicitly listed in this repository&apos;s README.
                </p>
              )}
            </section>

            <section className="repo-modal-section">
              <div className="repo-modal-section-head">
                <h3 className="repo-modal-section-title">Implementation &amp; Tech Stack</h3>
                <span className="repo-modal-muted">
                  {implementation.openIssues ?? repo.open_issues_count ?? 0} open issues
                </span>
              </div>

              {fallbackLanguages.length > 0 && (
                <>
                  <div className="lang-stack-bar" role="img" aria-label="Language breakdown bar">
                    {fallbackLanguages.map((lang) => {
                      const pct = Math.max(0, Number(lang.percent) || 0);
                      const color = lang.color || getLanguageColor(lang.name);
                      return (
                        <div
                          key={lang.name}
                          className="lang-stack-segment"
                          style={{ width: `${pct}%`, backgroundColor: color }}
                          title={`${lang.name}: ${pct}%`}
                        />
                      );
                    })}
                  </div>

                  <div className="lang-chip-row">
                    {fallbackLanguages.map((lang) => {
                      const color = lang.color || getLanguageColor(lang.name);
                      return (
                        <span key={lang.name} className="lang-chip">
                          <span
                            className="lang-dot"
                            style={{ backgroundColor: color }}
                            aria-hidden="true"
                          />
                          <span>{lang.name}</span>
                          <strong>{lang.percent}%</strong>
                        </span>
                      );
                    })}
                  </div>
                </>
              )}

              {topics.length > 0 && (
                <div className="repo-topics repo-modal-topics">
                  {topics.map((topic) => (
                    <span key={topic} className="repo-topic-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </section>

            <div className="repo-modal-bottom-grid">
              <section className="repo-modal-section">
                <h3 className="repo-modal-section-title">Recent Commits</h3>
                {recentCommits.length > 0 ? (
                  <ul className="commit-feed">
                    {recentCommits.map((commit) => (
                      <li key={`${commit.sha}-${commit.date}`} className="commit-item">
                        <div className="commit-item-top">
                          <span className="commit-sha">{String(commit.sha || '').slice(0, 7)}</span>
                          <span className="commit-date">{formatDate(commit.date)}</span>
                        </div>
                        <p className="commit-message">{commit.message}</p>
                        <span className="commit-author">by {commit.author || 'Maintainer'}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="repo-modal-muted">No recent commits available for this repository.</p>
                )}
              </section>

              <section className="repo-modal-section">
                <div className="repo-modal-section-head">
                  <h3 className="repo-modal-section-title">README Brief</h3>
                  {readmeExcerpt && (
                    <button
                      type="button"
                      className="readme-toggle-btn"
                      aria-expanded={readmeOpen}
                      onClick={() => setReadmeOpen((prev) => !prev)}
                    >
                      {readmeOpen ? 'Collapse' : 'Expand'}
                    </button>
                  )}
                </div>

                {readmeOpen && (
                  <div className="readme-box">
                    {readmeExcerpt ? (
                      <pre className="readme-excerpt">{readmeExcerpt}</pre>
                    ) : (
                      <p className="repo-modal-muted">No README excerpt available for this repository.</p>
                    )}
                  </div>
                )}
              </section>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
