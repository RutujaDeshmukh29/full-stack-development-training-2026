import { useRef } from 'react';

const TEMPLATE_OPTIONS = [
  { value: 'executive', label: 'Executive' },
  { value: 'modern', label: 'Modern' },
  { value: 'minimal', label: 'Minimal' },
];

const ACCENT_OPTIONS = [
  { value: 'emerald', label: 'Emerald', swatch: '#0f766e' },
  { value: 'cobalt', label: 'Cobalt', swatch: '#2563eb' },
  { value: 'slate', label: 'Slate', swatch: '#475569' },
];

function getScoreTier(score) {
  if (score >= 75) return 'high';
  if (score >= 50) return 'mid';
  return 'low';
}

export default function HeaderBar({
  atsScore = 0,
  theme = 'light',
  onToggleTheme,
  template = 'executive',
  onTemplateChange,
  accent = 'emerald',
  onAccentChange,
  onLoadSample,
  onLoadFullStackSample,
  onReset,
  onExportJson,
  onImportJson,
  onPrintPdf,
}) {
  const fileInputRef = useRef(null);
  const safeScore = Number.isFinite(atsScore) ? Math.max(0, Math.min(100, Math.round(atsScore))) : 0;
  const scoreTier = getScoreTier(safeScore);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    if (!event.target.files || event.target.files.length === 0) return;
    onImportJson?.(event);
    setTimeout(() => {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, 100);
  };

  return (
    <header className="header-bar no-print">
      <div className="header-brand">
        <div className="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 7h14M5 12h10M5 17h12"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="brand-text">
          <h1 className="brand-title">SkillSight</h1>
          <span className="brand-subtitle">ATS Resume &amp; JD Studio</span>
        </div>
        <div
          className={`header-score-pill header-score-pill--${scoreTier}`}
          title="Overall ATS readiness score"
          aria-live="polite"
        >
          <span className="score-dot" aria-hidden="true" />
          <span>ATS Score: {safeScore}%</span>
        </div>
      </div>

      <div className="header-controls">
        <div className="control-group">
          <label className="control-label" htmlFor="template-select">
            Template
          </label>
          <select
            id="template-select"
            className="header-select"
            value={template}
            onChange={(e) => onTemplateChange?.(e.target.value)}
          >
            {TEMPLATE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group" role="group" aria-label="Accent color">
          <span className="control-label">Accent</span>
          <div className="accent-pills">
            {ACCENT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`accent-pill ${accent === opt.value ? 'is-active' : ''}`}
                aria-pressed={accent === opt.value}
                title={`${opt.label} accent`}
                onClick={() => onAccentChange?.(opt.value)}
              >
                <span
                  className="accent-swatch"
                  style={{ backgroundColor: opt.swatch }}
                  aria-hidden="true"
                />
                <span className="accent-name">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onLoadSample}
          title="Load AI Engineer sample resume"
        >
          AI Sample
        </button>
        {onLoadFullStackSample && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onLoadFullStackSample}
            title="Load Java Full-Stack sample resume"
          >
            Full-Stack
          </button>
        )}
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
          Reset
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onExportJson}>
          Export
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleImportClick}>
          Import
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          className="sr-only-input"
          aria-label="Import resume JSON file"
          onChange={handleFileChange}
        />
        <button
          type="button"
          className="btn btn-icon btn-sm"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={onPrintPdf}>
          Export PDF
        </button>
      </div>
    </header>
  );
}
