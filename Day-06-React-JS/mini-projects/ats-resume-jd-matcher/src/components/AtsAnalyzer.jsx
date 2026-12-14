function getScoreMeta(score) {
  if (score >= 75) {
    return { tier: 'high', label: 'Strong Match' };
  }
  if (score >= 50) {
    return { tier: 'mid', label: 'Good Fit' };
  }
  return { tier: 'low', label: 'Needs Tailoring' };
}

export default function AtsAnalyzer({
  analysis,
  jobDescription = '',
  onJdChange,
  sampleJds = [],
  onAddMissingSkill,
}) {
  const score = Number.isFinite(analysis?.score)
    ? Math.max(0, Math.min(100, Math.round(analysis.score)))
    : 0;
  const keywordScore = Number.isFinite(analysis?.keywordScore)
    ? Math.max(0, Math.min(100, Math.round(analysis.keywordScore)))
    : 0;
  const matchedKeywords = Array.isArray(analysis?.matchedKeywords)
    ? analysis.matchedKeywords
    : [];
  const missingKeywords = Array.isArray(analysis?.missingKeywords)
    ? analysis.missingKeywords
    : [];
  const bulletFeedback = Array.isArray(analysis?.bulletFeedback) ? analysis.bulletFeedback : [];
  const completenessChecks = Array.isArray(analysis?.completenessChecks)
    ? analysis.completenessChecks
    : [];

  const { tier, label } = getScoreMeta(score);
  const passedChecks = completenessChecks.filter((item) => item.passed).length;

  return (
    <section className="ats-analyzer panel no-print" aria-label="ATS Matcher and JD Analyzer">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">ATS JD Matcher</h2>
          <p className="panel-subtitle">Compare your resume against any job description</p>
        </div>
        <span className={`score-badge score-badge--${tier}`}>{label}</span>
      </div>

      <div className="ats-body">
        <div className="ats-score-card">
          <div className="ats-score-row">
            <div>
              <span className="score-eyebrow">Overall ATS Readiness</span>
              <div className="score-big-value">{score}%</div>
            </div>
            <div className="score-sub-metric">
              <span className="score-eyebrow">JD Keyword Match</span>
              <strong className="keyword-score-value">{keywordScore}%</strong>
            </div>
          </div>

          <div
            className="score-progress-track"
            role="progressbar"
            aria-valuenow={score}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="ATS readiness score"
          >
            <div
              className={`score-progress-fill score-progress-fill--${tier}`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        <div className="jd-section">
          <div className="section-meta-row">
            <span className="field-label">Sample Role Presets</span>
            {jobDescription.trim().length > 0 && (
              <button type="button" className="btn-link" onClick={() => onJdChange?.('')}>
                Clear JD
              </button>
            )}
          </div>

          <div className="jd-preset-pills">
            {sampleJds.map((jd) => {
              const isSelected = jobDescription.trim() === (jd.text || '').trim();
              return (
                <button
                  key={jd.id}
                  type="button"
                  className={`preset-pill ${isSelected ? 'is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => onJdChange?.(jd.text)}
                >
                  {jd.label}
                </button>
              );
            })}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="ats-jd-textarea">
              Target Job Description
            </label>
            <textarea
              id="ats-jd-textarea"
              rows={5}
              className="field-textarea"
              value={jobDescription}
              onChange={(e) => onJdChange?.(e.target.value)}
              placeholder="Paste the job description here to extract required skills and match keywords..."
            />
          </div>
        </div>

        <div className="ats-section">
          <div className="section-meta-row">
            <h3 className="ats-section-title">Matched Keywords</h3>
            <span className="count-pill count-pill--good">{matchedKeywords.length}</span>
          </div>
          {matchedKeywords.length === 0 ? (
            <p className="meta-hint">
              Paste a job description or add matching skills to see matched keywords.
            </p>
          ) : (
            <div className="keyword-chip-grid">
              {matchedKeywords.map((kw) => (
                <span key={kw} className="keyword-chip keyword-chip--matched">
                  ✓ {kw}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="ats-section">
          <div className="section-meta-row">
            <h3 className="ats-section-title">Missing Keywords</h3>
            <span className="count-pill count-pill--warn">{missingKeywords.length}</span>
          </div>
          {missingKeywords.length === 0 ? (
            <p className="meta-hint">
              {jobDescription.trim()
                ? 'Great work — all extracted JD keywords appear in your resume!'
                : 'Add a job description above to detect missing keywords.'}
            </p>
          ) : (
            <>
              <p className="meta-hint">Click any keyword chip to add it to your Skills section:</p>
              <div className="keyword-chip-grid">
                {missingKeywords.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    className="keyword-chip keyword-chip--missing"
                    onClick={() => onAddMissingSkill?.(kw)}
                    title={`Add "${kw}" to resume skills`}
                  >
                    + {kw}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="ats-section">
          <div className="section-meta-row">
            <h3 className="ats-section-title">Completeness Checklist</h3>
            <span className="meta-count">
              {passedChecks}/{completenessChecks.length} passed
            </span>
          </div>
          <ul className="checklist">
            {completenessChecks.map((item) => (
              <li
                key={item.label}
                className={`checklist-item ${item.passed ? 'is-passed' : 'is-pending'}`}
              >
                <span className="check-indicator" aria-hidden="true">
                  {item.passed ? '✓' : '○'}
                </span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ats-section">
          <div className="section-meta-row">
            <h3 className="ats-section-title">Bullet Quality Audit</h3>
            <span className="meta-count">{bulletFeedback.length} bullet(s)</span>
          </div>
          {bulletFeedback.length === 0 ? (
            <p className="meta-hint">
              Add experience or project bullets to get action-verb and metric feedback.
            </p>
          ) : (
            <div className="bullet-audit-list">
              {bulletFeedback.map((item, idx) => (
                <div key={`${item.projectTitle}-${idx}`} className="audit-card">
                  <div className="audit-card-top">
                    <span className="audit-project">{item.projectTitle || 'Project'}</span>
                    <div className="audit-badges">
                      <span
                        className={`audit-badge ${
                          item.hasActionVerb ? 'audit-badge--pass' : 'audit-badge--warn'
                        }`}
                      >
                        {item.hasActionVerb ? '✓ Action Verb' : '! Action Verb'}
                      </span>
                      <span
                        className={`audit-badge ${
                          item.hasMetric ? 'audit-badge--pass' : 'audit-badge--warn'
                        }`}
                      >
                        {item.hasMetric ? '✓ Metric' : '! Metric'}
                      </span>
                    </div>
                  </div>
                  <p className="audit-bullet-text">{item.bullet}</p>
                  {item.suggestion && <p className="audit-suggestion">{item.suggestion}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
