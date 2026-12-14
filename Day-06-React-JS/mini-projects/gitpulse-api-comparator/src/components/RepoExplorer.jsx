import { useState, useMemo, useEffect } from 'react';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  Go: '#00add8',
  Rust: '#dea584',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Ruby: '#701516',
  PHP: '#4f5d95',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Dart: '#00b4ab',
  Jupyter: '#da5b0b',
};

function getLanguageColor(language, colorMap) {
  if (!language) return '#64748b';
  return colorMap.get(language) || LANGUAGE_COLORS[language] || '#38bdf8';
}

function formatCompactCount(value) {
  const num = Number(value) || 0;
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
  return String(num);
}

function formatUpdatedDate(isoString) {
  if (!isoString) return 'Unknown';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function RepoExplorer({ bundleA, bundleB, onSelectRepo, forcedOwner }) {
  const [ownerFilter, setOwnerFilter] = useState(forcedOwner || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [sortBy, setSortBy] = useState('stars');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (forcedOwner === 'A' || forcedOwner === 'B' || forcedOwner === 'all') {
      setOwnerFilter(forcedOwner);
      setShowAll(false);
    }
  }, [forcedOwner]);

  const colorMap = useMemo(() => {
    const map = new Map();
    const langs = [
      ...(bundleA?.stats?.topLanguages || []),
      ...(bundleB?.stats?.topLanguages || []),
    ];
    for (const item of langs) {
      if (item?.name && item?.color) {
        map.set(item.name, item.color);
      }
    }
    return map;
  }, [bundleA, bundleB]);

  const combinedRepos = useMemo(() => {
    const list = [];
    if (bundleA?.repos) {
      const loginA = bundleA.profile?.login || 'Dev A';
      for (const repo of bundleA.repos) {
        list.push({ ...repo, _slot: 'A', _ownerLogin: loginA });
      }
    }
    if (bundleB?.repos) {
      const loginB = bundleB.profile?.login || 'Dev B';
      for (const repo of bundleB.repos) {
        list.push({ ...repo, _slot: 'B', _ownerLogin: loginB });
      }
    }
    return list;
  }, [bundleA, bundleB]);

  const availableLanguages = useMemo(() => {
    const counts = new Map();
    for (const repo of combinedRepos) {
      if (ownerFilter !== 'all' && repo._slot !== ownerFilter) continue;
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([lang]) => lang);
  }, [combinedRepos, ownerFilter]);

  const activeLanguage =
    languageFilter === 'all' || availableLanguages.includes(languageFilter)
      ? languageFilter
      : 'all';

  const filteredRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = combinedRepos.filter((repo) => {
      if (ownerFilter !== 'all' && repo._slot !== ownerFilter) return false;
      if (activeLanguage !== 'all' && repo.language !== activeLanguage) return false;
      if (!query) return true;

      const nameMatch = (repo.name || '').toLowerCase().includes(query);
      const descMatch = (repo.description || '').toLowerCase().includes(query);
      const topicMatch = Array.isArray(repo.topics)
        ? repo.topics.some((topic) => topic.toLowerCase().includes(query))
        : false;
      return nameMatch || descMatch || topicMatch;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'forks') {
        return (b.forks_count || 0) - (a.forks_count || 0);
      }
      if (sortBy === 'updated') {
        return (
          new Date(b.updated_at || 0).getTime() -
          new Date(a.updated_at || 0).getTime()
        );
      }
      return (b.stargazers_count || 0) - (a.stargazers_count || 0);
    });

    return filtered;
  }, [combinedRepos, ownerFilter, activeLanguage, searchQuery, sortBy]);

  if (!bundleA && !bundleB) {
    return null;
  }

  const countA = bundleA?.repos?.length || 0;
  const countB = bundleB?.repos?.length || 0;
  const totalCount = countA + countB;
  const loginA = bundleA?.profile?.login || 'Dev A';
  const loginB = bundleB?.profile?.login || 'Dev B';
  const visibleRepos = showAll ? filteredRepos : filteredRepos.slice(0, 18);

  return (
    <section className="repo-explorer glass-panel" aria-label="Repository Explorer">
      <div className="repo-explorer-head">
        <div>
          <span className="section-kicker">Repository Telemetry</span>
          <h2 className="section-title">Repository Explorer</h2>
        </div>

        <div className="owner-tabs" role="tablist" aria-label="Filter by developer">
          <button
            type="button"
            role="tab"
            aria-selected={ownerFilter === 'all'}
            className={`owner-tab ${ownerFilter === 'all' ? 'active' : ''}`}
            onClick={() => {
              setOwnerFilter('all');
              setShowAll(false);
            }}
          >
            All <span className="tab-count">{totalCount}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={ownerFilter === 'A'}
            className={`owner-tab owner-tab-a ${ownerFilter === 'A' ? 'active' : ''}`}
            onClick={() => {
              setOwnerFilter('A');
              setShowAll(false);
            }}
          >
            @{loginA} <span className="tab-count">{countA}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={ownerFilter === 'B'}
            className={`owner-tab owner-tab-b ${ownerFilter === 'B' ? 'active' : ''}`}
            onClick={() => {
              setOwnerFilter('B');
              setShowAll(false);
            }}
          >
            @{loginB} <span className="tab-count">{countB}</span>
          </button>
        </div>
      </div>

      <div className="repo-controls">
        <div className="repo-search-wrap">
          <input
            type="search"
            className="repo-search-input"
            placeholder="Search repositories, descriptions, or topics..."
            aria-label="Search repositories"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowAll(false);
            }}
          />
        </div>

        <div className="repo-select-group">
          <label className="repo-select-label">
            <span>Language</span>
            <select
              className="repo-select"
              aria-label="Filter by language"
              value={activeLanguage}
              onChange={(e) => {
                setLanguageFilter(e.target.value);
                setShowAll(false);
              }}
            >
              <option value="all">All Languages ({availableLanguages.length})</option>
              {availableLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </label>

          <label className="repo-select-label">
            <span>Sort By</span>
            <select
              className="repo-select"
              aria-label="Sort repositories"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="stars">Most Stars</option>
              <option value="forks">Most Forks</option>
              <option value="updated">Recently Updated</option>
            </select>
          </label>
        </div>
      </div>

      <div className="repo-results-meta">
        <span>
          Showing <strong>{visibleRepos.length}</strong> of{' '}
          <strong>{filteredRepos.length}</strong> matching repositories
        </span>
        {(searchQuery || activeLanguage !== 'all' || ownerFilter !== 'all') && (
          <button
            type="button"
            className="repo-reset-btn"
            onClick={() => {
              setOwnerFilter('all');
              setSearchQuery('');
              setLanguageFilter('all');
              setShowAll(false);
            }}
          >
            Reset Filters
          </button>
        )}
      </div>

      {filteredRepos.length === 0 ? (
        <div className="repo-empty-state">
          <p>No repositories match your current filter criteria.</p>
        </div>
      ) : (
        <>
          <div className="repo-grid">
            {visibleRepos.map((repo) => {
              const langColor = getLanguageColor(repo.language, colorMap);
              const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [];
              const isInteractive = typeof onSelectRepo === 'function';

              const cardContent = (
                <>
                  <div className="repo-card-top">
                    <div className="repo-card-badges">
                      <span className={`repo-owner-pill slot-${repo._slot.toLowerCase()}`}>
                        {repo._slot} · @{repo._ownerLogin}
                      </span>
                      {repo.fork && <span className="repo-fork-badge">Fork</span>}
                    </div>
                    {isInteractive && repo.html_url && (
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="repo-ext-link"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${repo.name} on GitHub`}
                        title="Open on GitHub"
                      >
                        ↗
                      </a>
                    )}
                  </div>

                  <h3 className="repo-card-title">{repo.name}</h3>
                  <p className="repo-card-desc">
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

                  {isInteractive && (
                    <div className="repo-inspect-hint">
                      Inspect Workflow &amp; Implementation →
                    </div>
                  )}

                  <div className="repo-card-footer">
                    <span className="repo-lang">
                      <span
                        className="lang-dot"
                        style={{ backgroundColor: langColor }}
                        aria-hidden="true"
                      />
                      {repo.language || 'Plain'}
                    </span>

                    <div className="repo-metrics">
                      <span title="Stars">★ {formatCompactCount(repo.stargazers_count)}</span>
                      <span title="Forks">⑂ {formatCompactCount(repo.forks_count)}</span>
                      <span className="repo-updated" title="Last updated">
                        {formatUpdatedDate(repo.updated_at)}
                      </span>
                    </div>
                  </div>
                </>
              );

              if (isInteractive) {
                return (
                  <article
                    key={`${repo._slot}-${repo.id || repo.name}`}
                    className={`repo-card repo-card-${repo._slot.toLowerCase()} is-clickable`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${repo.name} workflow and implementation`}
                    onClick={() => onSelectRepo(repo)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectRepo(repo);
                      }
                    }}
                  >
                    {cardContent}
                  </article>
                );
              }

              return (
                <a
                  key={`${repo._slot}-${repo.id || repo.name}`}
                  className={`repo-card repo-card-${repo._slot.toLowerCase()}`}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {cardContent}
                </a>
              );
            })}
          </div>

          {filteredRepos.length > 18 && (
            <div className="repo-expand-row">
              <button
                type="button"
                className="repo-expand-btn"
                onClick={() => setShowAll((prev) => !prev)}
              >
                {showAll
                  ? 'Show Top 18'
                  : `Show All ${filteredRepos.length} Repositories`}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
