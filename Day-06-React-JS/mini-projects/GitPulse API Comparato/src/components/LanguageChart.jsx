function formatCompact(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '0';
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  return value.toLocaleString();
}

export default function LanguageChart({ bundleA, bundleB }) {
  if (!bundleA?.profile || !bundleB?.profile) {
    return null;
  }

  const profileA = bundleA.profile;
  const profileB = bundleB.profile;
  const statsA = bundleA.stats || {};
  const statsB = bundleB.stats || {};

  const headToHead = [
    {
      key: 'score',
      label: 'Impact Score',
      valA: statsA.score ?? 0,
      valB: statsB.score ?? 0,
      format: (v) => `${v}/100`,
    },
    {
      key: 'stars',
      label: 'Total Stars',
      valA: statsA.totalStars ?? 0,
      valB: statsB.totalStars ?? 0,
      format: formatCompact,
    },
    {
      key: 'followers',
      label: 'Followers',
      valA: profileA.followers ?? 0,
      valB: profileB.followers ?? 0,
      format: formatCompact,
    },
    {
      key: 'original',
      label: 'Original Repos',
      valA: statsA.originalCount ?? 0,
      valB: statsB.originalCount ?? 0,
      format: formatCompact,
    },
  ];

  const langsA = statsA.topLanguages || [];
  const langsB = statsB.topLanguages || [];

  return (
    <section className="chart-panel" aria-label="Head-to-head telemetry and language distribution">
      <div className="chart-section">
        <div className="chart-section-header">
          <div>
            <h3 className="chart-title">Head-to-Head Telemetry</h3>
            <p className="chart-subtitle">Normalized relative output across core engineering signals</p>
          </div>
          <div className="chart-legend">
            <span className="legend-item legend-a">
              <span className="legend-dot" aria-hidden="true" />
              @{profileA.login}
            </span>
            <span className="legend-item legend-b">
              <span className="legend-dot" aria-hidden="true" />
              @{profileB.login}
            </span>
          </div>
        </div>

        <div className="h2h-list">
          {headToHead.map((row) => {
            const maxVal = Math.max(row.valA, row.valB, 1);
            const pctA = Math.round((row.valA / maxVal) * 100);
            const pctB = Math.round((row.valB / maxVal) * 100);
            const aWins = row.valA > row.valB;
            const bWins = row.valB > row.valA;

            return (
              <div key={row.key} className="h2h-row">
                <div className="h2h-meta">
                  <span className={`h2h-val h2h-val-a ${aWins ? 'metric-win' : ''}`}>
                    {row.format(row.valA)}
                  </span>
                  <span className="h2h-label">{row.label}</span>
                  <span className={`h2h-val h2h-val-b ${bWins ? 'metric-win' : ''}`}>
                    {row.format(row.valB)}
                  </span>
                </div>

                <div className="h2h-bars">
                  <div className="h2h-track h2h-track-a" title={`@${profileA.login}: ${row.format(row.valA)}`}>
                    <div
                      className={`h2h-fill h2h-fill-a ${aWins ? 'is-leader' : ''}`}
                      style={{ width: `${row.valA === 0 ? 0 : Math.max(pctA, 4)}%` }}
                    />
                  </div>
                  <div className="h2h-track h2h-track-b" title={`@${profileB.login}: ${row.format(row.valB)}`}>
                    <div
                      className={`h2h-fill h2h-fill-b ${bWins ? 'is-leader' : ''}`}
                      style={{ width: `${row.valB === 0 ? 0 : Math.max(pctB, 4)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="chart-section">
        <div className="chart-section-header">
          <div>
            <h3 className="chart-title">Language Distribution</h3>
            <p className="chart-subtitle">Primary stack share across public repositories</p>
          </div>
        </div>

        <div className="lang-bars">
          {[
            { slot: 'A', login: profileA.login, langs: langsA },
            { slot: 'B', login: profileB.login, langs: langsB },
          ].map((col) => (
            <div key={col.slot} className={`lang-column ${col.slot === 'B' ? 'slot-b' : 'slot-a'}`}>
              <div className="lang-column-header">
                <span className={`slot-badge ${col.slot === 'B' ? 'slot-b' : 'slot-a'}`}>
                  DEV {col.slot}
                </span>
                <span className="lang-column-login">@{col.login}</span>
              </div>

              {col.langs.length === 0 ? (
                <p className="lang-empty">No primary languages detected.</p>
              ) : (
                <ul className="lang-list">
                  {col.langs.map((lang) => {
                    const color = lang.color || '#38bdf8';
                    const pct = Math.max(0, Math.min(100, Number(lang.percent) || 0));

                    return (
                      <li key={lang.name} className="lang-item">
                        <div className="lang-item-top">
                          <span className="lang-name">
                            <span
                              className="lang-dot"
                              style={{ backgroundColor: color }}
                              aria-hidden="true"
                            />
                            <span>{lang.name}</span>
                          </span>
                          <span className="lang-stats">
                            <span className="lang-count">{lang.count} repos</span>
                            <span className="lang-pct">{pct}%</span>
                          </span>
                        </div>
                        <div className="lang-track">
                          <div
                            className="lang-fill"
                            style={{ width: `${pct}%`, backgroundColor: color }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
