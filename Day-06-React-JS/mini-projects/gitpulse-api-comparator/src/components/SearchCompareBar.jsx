import { useState } from 'react';

export default function SearchCompareBar({
  userAInput = '',
  userBInput = '',
  onChangeA,
  onChangeB,
  onCompare,
  onRefresh,
  canRefresh = false,
  onSwap,
  loading = false,
  presets = [],
  onSelectPreset,
  theme = 'dark',
  onToggleTheme,
  demoMode = false,
  onToggleDemoMode,
  hasToken = false,
  onSaveToken,
}) {
  const [tokenOpen, setTokenOpen] = useState(false);
  const [tokenDraft, setTokenDraft] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!loading) {
      onCompare?.(event);
    }
  };

  const handleSaveToken = (event) => {
    event.preventDefault();
    onSaveToken?.(tokenDraft.trim());
    setTokenDraft('');
    setTokenOpen(false);
  };

  const handleClearToken = () => {
    onSaveToken?.('');
    setTokenDraft('');
    setTokenOpen(false);
  };

  const normalizedA = userAInput.trim().toLowerCase();
  const normalizedB = userBInput.trim().toLowerCase();
  const canCompare = Boolean((normalizedA || normalizedB) && !loading);
  const singleMode = Boolean((normalizedA && !normalizedB) || (!normalizedA && normalizedB));

  return (
    <header className="top-header">
      <div className="top-nav">
        <div className="brand-block">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div>
            <div className="brand-title-row">
              <h1 className="brand-title">GitPulse</h1>
              <span className="brand-badge">API Comparator</span>
            </div>
            <p className="brand-subtitle">Head-to-head GitHub engineering telemetry &amp; repository analytics</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className={`token-toggle ${hasToken ? 'is-active' : ''}`}
            onClick={() => setTokenOpen((prev) => !prev)}
            aria-expanded={tokenOpen}
            title="Optional personal GitHub token for local 5,000 req/hr quota"
          >
            <span>{hasToken ? 'Token: 5k/hr' : 'API Token'}</span>
          </button>

          <button
            type="button"
            className={`demo-toggle ${demoMode ? 'is-active' : ''}`}
            onClick={() => onToggleDemoMode?.()}
            aria-pressed={Boolean(demoMode)}
            title="Toggle between live GitHub REST API and offline snapshot bundles"
          >
            <span className="status-dot" aria-hidden="true" />
            <span>{demoMode ? 'Demo Snapshots: ON' : 'Live GitHub API'}</span>
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => onToggleTheme?.()}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>

      {tokenOpen && (
        <form className="token-drawer glass-panel" onSubmit={handleSaveToken}>
          <div className="token-drawer-copy">
            <strong>GitHub API Quota Boost (5,000 req/hr)</strong>
            <span>
              Deployed Vercel sites automatically use your server-side <code>GITHUB_TOKEN</code> env var via <code>/api/github</code>. Locally, paste an optional read-only token (saved only in your browser):
            </span>
          </div>
          <div className="token-drawer-controls">
            <input
              type="password"
              className="token-input"
              placeholder={hasToken ? 'Token active — paste new to replace' : 'github_pat_...'}
              value={tokenDraft}
              onChange={(e) => setTokenDraft(e.target.value)}
              autoComplete="off"
              aria-label="GitHub Personal Access Token"
            />
            <button type="submit" className="token-save-btn" disabled={!tokenDraft.trim()}>
              Save Token
            </button>
            {hasToken && (
              <button type="button" className="token-clear-btn" onClick={handleClearToken}>
                Clear
              </button>
            )}
          </div>
        </form>
      )}

      <section className="search-shell" aria-label="Developer comparison controls">
        <form className="compare-form" onSubmit={handleSubmit}>
          <div className="input-group input-group-a">
            <label htmlFor="dev-a-input" className="input-label">
              <span className="slot-dot slot-dot-a" aria-hidden="true" />
              Developer A
            </label>
            <div className="input-wrap">
              <span className="input-prefix" aria-hidden="true">@</span>
              <input
                id="dev-a-input"
                type="text"
                className="username-input"
                value={userAInput}
                onChange={(e) => onChangeA?.(e.target.value)}
                placeholder="Enter GitHub ID"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </div>

          <button
            type="button"
            className="swap-btn"
            onClick={() => onSwap?.()}
            disabled={loading}
            aria-label="Swap Developer A and Developer B"
            title="Swap Developer A and Developer B"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 16V4m0 0L3 8m4-4 4 4" />
              <path d="M17 8v12m0 0 4-4m-4 4-4-4" />
            </svg>
          </button>

          <div className="input-group input-group-b">
            <label htmlFor="dev-b-input" className="input-label">
              <span className="slot-dot slot-dot-b" aria-hidden="true" />
              Developer B
            </label>
            <div className="input-wrap">
              <span className="input-prefix" aria-hidden="true">@</span>
              <input
                id="dev-b-input"
                type="text"
                className="username-input"
                value={userBInput}
                onChange={(e) => onChangeB?.(e.target.value)}
                placeholder="Optional 2nd GitHub ID"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </div>

            <div className="compare-submit-group">
              <button type="submit" className="compare-btn" disabled={!canCompare}>
                {loading ? (
                  <>
                    <span className="btn-spinner" aria-hidden="true" />
                    <span>Scanning...</span>
                  </>
                ) : (
                  <>
                    <span>{singleMode ? 'Analyze' : 'Compare'}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
              {canRefresh && !demoMode && (
                <button
                  type="button"
                  className="refresh-btn"
                  onClick={() => onRefresh?.()}
                  disabled={loading}
                  title="Bypass 30-min cache and fetch fresh live data"
                  aria-label="Refresh live data"
                >
                  ↻
                </button>
              )}
            </div>
        </form>

        {presets.length > 0 && (
          <div className="preset-row">
            <span className="preset-label">Presets</span>
            <div className="preset-list">
              {presets.map((preset) => {
                const isActive =
                  normalizedA === preset.userA.toLowerCase() &&
                  normalizedB === preset.userB.toLowerCase();

                return (
                  <button
                    key={preset.id}
                    type="button"
                    className={`preset-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => onSelectPreset?.(preset)}
                    disabled={loading}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </header>
  );
}
