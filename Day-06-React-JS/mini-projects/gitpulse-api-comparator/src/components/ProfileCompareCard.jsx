function formatCompact(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '0';
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  return value.toLocaleString();
}

function normalizeBlogUrl(blog) {
  if (!blog || typeof blog !== 'string') return '';
  const trimmed = blog.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function isWinning(mine, opponent) {
  return (
    Boolean(opponent !== undefined && opponent !== null) &&
    typeof mine === 'number' &&
    typeof opponent === 'number' &&
    mine > opponent
  );
}

export default function ProfileCompareCard({
  slot = 'A',
  bundle,
  opponentStats,
  loading = false,
  isBookmarked = false,
  onToggleBookmark,
  onInspectCandidate,
  isAudited = false,
}) {
  const slotKey = slot === 'B' ? 'B' : 'A';
  const slotClass = slotKey === 'B' ? 'slot-b' : 'slot-a';

  if (loading) {
    return (
      <article
        className={`profile-card skeleton-card ${slotClass}`}
        aria-busy="true"
        aria-label={`Loading Developer ${slotKey}`}
      >
        <div className="skeleton-top">
          <div className="skeleton-pill shimmer" />
          <div className="skeleton-icon shimmer" />
        </div>
        <div className="skeleton-identity">
          <div className="skeleton-avatar shimmer" />
          <div className="skeleton-lines">
            <div className="skeleton-line skeleton-line-lg shimmer" />
            <div className="skeleton-line skeleton-line-sm shimmer" />
            <div className="skeleton-line skeleton-line-md shimmer" />
          </div>
        </div>
        <div className="skeleton-metrics">
          {['score', 'followers', 'stars', 'repos', 'forks', 'top'].map((key) => (
            <div key={key} className="skeleton-box shimmer" />
          ))}
        </div>
      </article>
    );
  }

  if (!bundle || !bundle.profile) {
    return (
      <article className={`profile-card profile-card-empty ${slotClass}`}>
        <div className="profile-card-top">
          <span className={`slot-badge ${slotClass}`}>DEV {slotKey}</span>
        </div>
        <p className="empty-card-copy">
          Enter a GitHub username for Developer {slotKey} and click Compare to inspect telemetry.
        </p>
      </article>
    );
  }

  const { profile, stats = {}, isDemo = false } = bundle;
  const blogUrl = normalizeBlogUrl(profile.blog);
  const topRepo = stats.topRepo || null;

  const scoreVal = stats.score ?? 0;
  const followersVal = profile.followers ?? 0;
  const starsVal = stats.totalStars ?? 0;
  const publicReposVal = profile.public_repos ?? 0;
  const forksVal = stats.totalForks ?? 0;
  const topRepoStarsVal = topRepo?.stargazers_count ?? 0;

  const metrics = [
    {
      key: 'score',
      label: 'Impact Score',
      value: `${scoreVal}`,
      suffix: '/100',
      win: isWinning(scoreVal, opponentStats?.score),
    },
    {
      key: 'followers',
      label: 'Followers',
      value: formatCompact(followersVal),
      win: isWinning(followersVal, opponentStats?.followers),
    },
    {
      key: 'stars',
      label: 'Total Stars',
      value: formatCompact(starsVal),
      win: isWinning(starsVal, opponentStats?.totalStars),
    },
    {
      key: 'repos',
      label: 'Public Repos',
      value: formatCompact(publicReposVal),
      win: isWinning(publicReposVal, opponentStats?.public_repos),
    },
    {
      key: 'forks',
      label: 'Total Forks',
      value: formatCompact(forksVal),
      win: isWinning(forksVal, opponentStats?.totalForks),
    },
  ];

  const topRepoWins = Boolean(topRepo) && isWinning(topRepoStarsVal, opponentStats?.topRepo?.stargazers_count);

  return (
    <article className={`profile-card ${slotClass}`}>
      <div className="profile-card-top">
        <div className="profile-badges">
          <span className={`slot-badge ${slotClass}`}>DEV {slotKey}</span>
          {isDemo && <span className="demo-badge">Demo Snapshot</span>}
        </div>

        <div className="profile-card-actions">
          {onInspectCandidate && (
            <button
              type="button"
              className={`recruiter-brief-btn ${isAudited ? 'is-audited' : ''}`}
              onClick={() => onInspectCandidate?.(slotKey)}
              title={`Open Recruiter Audit for @${profile.login}`}
            >
              Recruiter Brief →
            </button>
          )}

          <button
            type="button"
            className={`bookmark-btn ${isBookmarked ? 'is-bookmarked' : ''}`}
            onClick={() => onToggleBookmark?.(profile)}
            aria-pressed={Boolean(isBookmarked)}
            aria-label={isBookmarked ? `Remove @${profile.login} from saved` : `Save @${profile.login}`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark developer'}
          >
            <svg
              viewBox="0 0 24 24"
              fill={isBookmarked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        </div>
      </div>

      <div className="profile-identity">
        <img
          src={profile.avatar_url}
          alt={profile.name || profile.login}
          className="profile-avatar"
          loading="lazy"
        />
        <div className="profile-headings">
          <h2 className="profile-name">{profile.name || profile.login}</h2>
          <a
            href={profile.html_url || `https://github.com/${profile.login}`}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-login"
          >
            @{profile.login}
          </a>
          {profile.bio && <p className="profile-bio">{profile.bio}</p>}
        </div>
      </div>

      {(profile.company || profile.location || blogUrl) && (
        <ul className="profile-meta">
          {profile.company && (
            <li className="meta-chip" title="Company">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
              </svg>
              <span>{profile.company}</span>
            </li>
          )}
          {profile.location && (
            <li className="meta-chip" title="Location">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{profile.location}</span>
            </li>
          )}
          {blogUrl && (
            <li className="meta-chip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              <a href={blogUrl} target="_blank" rel="noopener noreferrer" className="meta-link">
                {profile.blog.replace(/^https?:\/\//i, '').replace(/\/$/, '')}
              </a>
            </li>
          )}
        </ul>
      )}

      <div className="metric-grid">
        {metrics.map((metric) => (
          <div
            key={metric.key}
            className={`metric-tile ${metric.win ? 'metric-win' : ''}`}
          >
            <div className="metric-header">
              <span className="metric-label">{metric.label}</span>
              {metric.win && <span className="win-badge">WIN</span>}
            </div>
            <div className="metric-value">
              <span>{metric.value}</span>
              {metric.suffix && <span className="metric-suffix">{metric.suffix}</span>}
            </div>
          </div>
        ))}

        <div className={`metric-tile metric-tile-repo ${topRepoWins ? 'metric-win' : ''}`}>
          <div className="metric-header">
            <span className="metric-label">Top Repo</span>
            {topRepoWins && <span className="win-badge">WIN</span>}
          </div>
          {topRepo ? (
            <div className="top-repo-value">
              <a
                href={topRepo.html_url || `https://github.com/${profile.login}/${topRepo.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="top-repo-link"
                title={topRepo.name}
              >
                {topRepo.name}
              </a>
              <span className="top-repo-stars">★ {formatCompact(topRepoStarsVal)}</span>
            </div>
          ) : (
            <div className="metric-value">—</div>
          )}
        </div>
      </div>
    </article>
  );
}
