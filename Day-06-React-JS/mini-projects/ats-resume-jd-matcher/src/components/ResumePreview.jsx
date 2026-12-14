import React from 'react';

const TEMPLATE_LABELS = {
  executive: 'Executive',
  modern: 'Modern',
  minimal: 'Minimal',
};

const ACCENT_LABELS = {
  emerald: 'Emerald',
  cobalt: 'Cobalt',
  slate: 'Slate',
};

function formatHref(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function displayUrl(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');
}

export default function ResumePreview({
  resume,
  template = 'executive',
  accent = 'emerald',
  onPreviewCertPdf,
}) {
  const safeResume = resume || {};
  const personal = safeResume.personal || {};

  const skills = Array.isArray(safeResume.skills)
    ? safeResume.skills.filter((s) => typeof s === 'string' && s.trim())
    : [];

  const skillCategories = Array.isArray(safeResume.skillCategories)
    ? safeResume.skillCategories.filter(
        (g) => g && (g.category?.trim() || g.items?.trim()),
      )
    : [];

  // Show uncategorized extra skills cleanly alongside grouped skills (e.g. clicked from ATS Missing Keywords)
  const categorizedTokenSet = new Set(
    skillCategories.flatMap((group) =>
      String(group.items || '')
        .split(',')
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean),
    ),
  );
  const extraSkills =
    skillCategories.length > 0
      ? skills.filter((skill) => !categorizedTokenSet.has(skill.trim().toLowerCase()))
      : skills;

  const experience = Array.isArray(safeResume.experience)
    ? safeResume.experience.filter(
        (exp) =>
          exp &&
          (exp.title?.trim() ||
            exp.organization?.trim() ||
            (Array.isArray(exp.bullets) && exp.bullets.some((b) => b?.trim()))),
      )
    : [];

  const projects = Array.isArray(safeResume.projects)
    ? safeResume.projects.filter(
        (p) =>
          p &&
          (p.title?.trim() ||
            p.techStack?.trim() ||
            (Array.isArray(p.bullets) && p.bullets.some((b) => b?.trim()))),
      )
    : [];

  const education = Array.isArray(safeResume.education)
    ? safeResume.education.filter(
        (e) => e && (e.degree?.trim() || e.institute?.trim()),
      )
    : [];

  const milestones = Array.isArray(safeResume.milestones)
    ? safeResume.milestones.filter(
        (m) => m && (m.title?.trim() || m.description?.trim()),
      )
    : [];

  const certifications = Array.isArray(safeResume.certifications)
    ? safeResume.certifications.filter((c) =>
        typeof c === 'string' ? c.trim() : Boolean(c?.name?.trim()),
      )
    : [];

  const activeTemplate = TEMPLATE_LABELS[template] ? template : 'executive';
  const activeAccent = ACCENT_LABELS[accent] ? accent : 'emerald';
  const showPhoto = Boolean(personal.showProfileImage && personal.profileImage);

  const contactItems = [
    personal.email?.trim()
      ? { label: personal.email.trim(), href: `mailto:${personal.email.trim()}` }
      : null,
    personal.phone?.trim()
      ? { label: personal.phone.trim(), href: `tel:${personal.phone.trim()}` }
      : null,
    personal.location?.trim() ? { label: personal.location.trim() } : null,
    personal.linkedin?.trim()
      ? {
          label: displayUrl(personal.linkedin),
          href: formatHref(personal.linkedin),
        }
      : null,
    personal.github?.trim()
      ? {
          label: displayUrl(personal.github),
          href: formatHref(personal.github),
        }
      : null,
    personal.portfolio?.trim()
      ? {
          label: displayUrl(personal.portfolio),
          href: formatHref(personal.portfolio),
        }
      : null,
  ].filter(Boolean);

  const hasAnyContent =
    Boolean(personal.fullName?.trim()) ||
    Boolean(personal.role?.trim()) ||
    Boolean(personal.summary?.trim()) ||
    showPhoto ||
    contactItems.length > 0 ||
    skills.length > 0 ||
    skillCategories.length > 0 ||
    experience.length > 0 ||
    projects.length > 0 ||
    education.length > 0 ||
    milestones.length > 0 ||
    certifications.length > 0;

  return (
    <section className="preview-pane" aria-label="Live A4 Resume Preview">
      <div className="preview-pane-bar no-print">
        <div className="preview-pane-title">
          <span className="preview-dot" aria-hidden="true" />
          <span>A4 Live Preview</span>
        </div>
        <div className="preview-pane-meta">
          <span className="preview-meta-pill">
            {showPhoto ? 'With Photo' : 'Classic ATS'}
          </span>
          <span className="preview-meta-pill">
            {TEMPLATE_LABELS[activeTemplate]}
          </span>
          <span className={`preview-meta-pill accent-dot-${activeAccent}`}>
            {ACCENT_LABELS[activeAccent]}
          </span>
        </div>
      </div>

      <div className="preview-scroll-area">
        <article
          id="resume-sheet"
          className={`resume-sheet template-${activeTemplate} accent-${activeAccent} ${
            showPhoto ? 'has-profile-photo' : ''
          }`}
        >
          {!hasAnyContent ? (
            <div className="sheet-empty-state">
              <h2>Your Resume Canvas Is Empty</h2>
              <p>
                Fill out your details in the left editor or click{' '}
                <strong>Load AI Sample</strong> in the top bar to populate a
                complete ATS-ready resume.
              </p>
            </div>
          ) : (
            <>
              <header className="sheet-header">
                <div className="sheet-header-row">
                  {showPhoto && (
                    <div className="sheet-avatar-wrap">
                      <img
                        src={personal.profileImage}
                        alt={personal.fullName?.trim() || 'Candidate photo'}
                        className="sheet-avatar"
                      />
                    </div>
                  )}

                  <div className="sheet-header-main">
                    <div className="sheet-identity">
                      <h1 className="sheet-name">
                        {personal.fullName?.trim() || 'Your Full Name'}
                      </h1>
                      {personal.role?.trim() && (
                        <p className="sheet-role">{personal.role.trim()}</p>
                      )}
                    </div>

                    {contactItems.length > 0 && (
                      <ul className="sheet-contact-list">
                        {contactItems.map((item, idx) => (
                          <li key={`${item.label}-${idx}`} className="sheet-contact-item">
                            {item.href ? (
                              <a
                                href={item.href}
                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                rel={
                                  item.href.startsWith('http')
                                    ? 'noopener noreferrer'
                                    : undefined
                                }
                              >
                                {item.label}
                              </a>
                            ) : (
                              <span>{item.label}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </header>

              {personal.summary?.trim() && (
                <section className="sheet-section">
                  <h2 className="sheet-section-title">Professional Summary</h2>
                  <p className="sheet-summary">{personal.summary.trim()}</p>
                </section>
              )}

              {(skillCategories.length > 0 || skills.length > 0) && (
                <section className="sheet-section">
                  <h2 className="sheet-section-title">Technical Skills</h2>

                  {skillCategories.length > 0 && (
                    <div className="sheet-skill-groups">
                      {skillCategories.map((group, gIdx) => (
                        <p key={group.id || `group-${gIdx}`} className="sheet-skill-group-line">
                          {group.category?.trim() && (
                            <strong className="sheet-skill-cat-label">
                              {group.category.trim()}:{' '}
                            </strong>
                          )}
                          <span>{group.items?.trim()}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  {extraSkills.length > 0 && (
                    <ul className="sheet-skills-list">
                      {extraSkills.map((skill, idx) => (
                        <li key={`${skill}-${idx}`} className="sheet-skill-tag">
                          {skill.trim()}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {experience.length > 0 && (
                <section className="sheet-section">
                  <h2 className="sheet-section-title">Experience</h2>
                  <div className="sheet-entries">
                    {experience.map((exp, idx) => {
                      const validBullets = Array.isArray(exp.bullets)
                        ? exp.bullets.filter((b) => typeof b === 'string' && b.trim())
                        : [];

                      return (
                        <div key={exp.id || `exp-${idx}`} className="sheet-exp-item">
                          <div className="sheet-entry-split">
                            <div>
                              <h3 className="sheet-entry-title">
                                {exp.title?.trim() || 'Role / Position'}
                              </h3>
                              {exp.organization?.trim() && (
                                <p className="sheet-org-line">{exp.organization.trim()}</p>
                              )}
                            </div>
                            <div className="sheet-entry-right">
                              {exp.duration?.trim() && (
                                <span className="sheet-entry-date">{exp.duration.trim()}</span>
                              )}
                              {exp.location?.trim() && (
                                <span className="sheet-entry-submeta">{exp.location.trim()}</span>
                              )}
                            </div>
                          </div>

                          {validBullets.length > 0 && (
                            <ul className="sheet-bullets">
                              {validBullets.map((bullet, bIdx) => (
                                <li key={`exp-bullet-${bIdx}`}>{bullet.trim()}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {projects.length > 0 && (
                <section className="sheet-section">
                  <h2 className="sheet-section-title">Projects</h2>
                  <div className="sheet-entries">
                    {projects.map((project, idx) => {
                      const validBullets = Array.isArray(project.bullets)
                        ? project.bullets.filter((b) => typeof b === 'string' && b.trim())
                        : [];
                      const validLinks = Array.isArray(project.links)
                        ? project.links.filter((l) => l && l.url?.trim())
                        : [];

                      return (
                        <div
                          key={project.id || `proj-${idx}`}
                          className="sheet-project-item"
                        >
                          <div className="sheet-entry-header">
                            <div className="sheet-entry-title-group">
                              <h3 className="sheet-entry-title">
                                {project.title?.trim() || 'Untitled Project'}
                              </h3>
                              {project.techStack?.trim() && (
                                <span className="sheet-tech-stack">
                                  {project.techStack.trim()}
                                </span>
                              )}
                            </div>
                          </div>

                          {validLinks.length > 0 && (
                            <div className="sheet-project-links">
                              {validLinks.map((lnk, lIdx) => (
                                <a
                                  key={lnk.id || `lnk-${lIdx}`}
                                  className="sheet-entry-link"
                                  href={formatHref(lnk.url)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {lnk.label?.trim() ? `${lnk.label.trim()}: ` : ''}
                                  {displayUrl(lnk.url)}
                                </a>
                              ))}
                            </div>
                          )}

                          {validBullets.length > 0 && (
                            <ul className="sheet-bullets">
                              {validBullets.map((bullet, bIdx) => (
                                <li key={`bullet-${bIdx}`}>{bullet.trim()}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {education.length > 0 && (
                <section className="sheet-section">
                  <h2 className="sheet-section-title">Education</h2>
                  <div className="sheet-entries">
                    {education.map((edu, idx) => (
                      <div
                        key={edu.id || `edu-${idx}`}
                        className="sheet-education-item"
                      >
                        <div className="sheet-entry-split">
                          <div>
                            <h3 className="sheet-entry-title">
                              {edu.degree?.trim() || 'Degree / Program'}
                            </h3>
                            {edu.institute?.trim() && (
                              <p className="sheet-edu-institute">
                                {edu.institute.trim()}
                              </p>
                            )}
                          </div>
                          <div className="sheet-edu-meta">
                            {edu.year?.trim() && (
                              <span className="sheet-edu-year">{edu.year.trim()}</span>
                            )}
                            {edu.score?.trim() && (
                              <span className="sheet-edu-score">{edu.score.trim()}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {milestones.length > 0 && (
                <section className="sheet-section">
                  <h2 className="sheet-section-title">
                    Research, Hackathons &amp; Achievements
                  </h2>
                  <ul className="sheet-milestone-list">
                    {milestones.map((mile, idx) => (
                      <li key={mile.id || `mile-${idx}`} className="sheet-milestone-item">
                        <div className="sheet-milestone-line">
                          {mile.category?.trim() && (
                            <span className="sheet-milestone-badge">
                              {mile.category.trim()}
                            </span>
                          )}
                          <strong>{mile.title?.trim() || 'Achievement'}</strong>
                          {mile.organizer?.trim() && (
                            <span className="sheet-milestone-org">
                              {' '}— {mile.organizer.trim()}
                            </span>
                          )}
                          {mile.year?.trim() && (
                            <span className="sheet-milestone-year">
                              {' '}({mile.year.trim()})
                            </span>
                          )}
                        </div>
                        {mile.description?.trim() && (
                          <p className="sheet-milestone-desc">{mile.description.trim()}</p>
                        )}
                        {mile.link?.trim() && (
                          <a
                            className="sheet-entry-link"
                            href={formatHref(mile.link)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {displayUrl(mile.link)}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {certifications.length > 0 && (
                <section className="sheet-section">
                  <h2 className="sheet-section-title">Certifications</h2>
                  <ul className="sheet-cert-list">
                    {certifications.map((cert, idx) => {
                      const certObj =
                        typeof cert === 'string' ? { name: cert } : cert;
                      return (
                        <li key={certObj.id || `cert-${idx}`} className="sheet-cert-item">
                          <span className="sheet-cert-main">
                            <strong>{certObj.name?.trim()}</strong>
                            {certObj.issuer?.trim() && (
                              <span className="sheet-cert-issuer">
                                {' '}– {certObj.issuer.trim()}
                              </span>
                            )}
                            {certObj.date?.trim() && (
                              <span className="sheet-cert-date">
                                {' '}({certObj.date.trim()})
                              </span>
                            )}
                          </span>

                          {certObj.credentialUrl?.trim() && (
                            <a
                              className="sheet-cert-link"
                              href={formatHref(certObj.credentialUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Verify ↗
                            </a>
                          )}

                          {certObj.pdfId && (
                            <button
                              type="button"
                              className="sheet-cert-pdf-btn no-print"
                              onClick={() => onPreviewCertPdf?.(certObj)}
                              title={`Preview ${certObj.pdfFileName || 'Certificate PDF'}`}
                            >
                              PDF: {certObj.pdfFileName || 'Certificate'}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
            </>
          )}
        </article>
      </div>
    </section>
  );
}
