import { useState } from 'react';

const TABS = ['Profile', 'Skills', 'Projects', 'Education'];

export default function EditorSidebar({
  resume,
  onUpdatePersonal,
  onAddSkill,
  onRemoveSkill,
  onAddProject,
  onUpdateProject,
  onRemoveProject,
  onAddEducation,
  onUpdateEducation,
  onRemoveEducation,
  onUpdateCertifications,
}) {
  const [activeTab, setActiveTab] = useState('Profile');
  const [skillInput, setSkillInput] = useState('');
  const [certInput, setCertInput] = useState('');

  const personal = resume?.personal || {};
  const skills = Array.isArray(resume?.skills) ? resume.skills : [];
  const projects = Array.isArray(resume?.projects) ? resume.projects : [];
  const education = Array.isArray(resume?.education) ? resume.education : [];
  const certifications = Array.isArray(resume?.certifications) ? resume.certifications : [];

  const handleSkillSubmit = (event) => {
    event.preventDefault();
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    onAddSkill?.(trimmed);
    setSkillInput('');
  };

  const handleBulletChange = (project, bulletIndex, nextValue) => {
    const bullets = Array.isArray(project.bullets) ? [...project.bullets] : [];
    bullets[bulletIndex] = nextValue;
    onUpdateProject?.(project.id, 'bullets', bullets);
  };

  const handleAddBullet = (project) => {
    const bullets = Array.isArray(project.bullets) ? [...project.bullets, ''] : [''];
    onUpdateProject?.(project.id, 'bullets', bullets);
  };

  const handleRemoveBullet = (project, bulletIndex) => {
    const bullets = (project.bullets || []).filter((_, idx) => idx !== bulletIndex);
    onUpdateProject?.(project.id, 'bullets', bullets);
  };

  const handleAddCertification = (event) => {
    event.preventDefault();
    const trimmed = certInput.trim();
    if (!trimmed) return;
    onUpdateCertifications?.([...certifications, trimmed]);
    setCertInput('');
  };

  const handleEditCertification = (index, value) => {
    const next = certifications.map((item, idx) => (idx === index ? value : item));
    onUpdateCertifications?.(next);
  };

  const handleRemoveCertification = (index) => {
    const next = certifications.filter((_, idx) => idx !== index);
    onUpdateCertifications?.(next);
  };

  return (
    <aside className="editor-sidebar panel no-print" aria-label="Resume Editor">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Resume Builder</h2>
          <p className="panel-subtitle">Edit sections to update the live A4 preview</p>
        </div>
      </div>

      <nav className="editor-tabs" role="tablist" aria-label="Resume sections">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={`editor-tab ${activeTab === tab ? 'is-active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      <div className="editor-body">
        {activeTab === 'Profile' && (
          <div className="form-stack">
            <div className="form-row-two">
              <div className="field">
                <label className="field-label" htmlFor="personal-fullName">
                  Full Name
                </label>
                <input
                  id="personal-fullName"
                  type="text"
                  className="field-input"
                  value={personal.fullName || ''}
                  onChange={(e) => onUpdatePersonal?.('fullName', e.target.value)}
                  placeholder="Aarav Sharma"
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="personal-role">
                  Target Role
                </label>
                <input
                  id="personal-role"
                  type="text"
                  className="field-input"
                  value={personal.role || ''}
                  onChange={(e) => onUpdatePersonal?.('role', e.target.value)}
                  placeholder="Java Full-Stack Developer"
                />
              </div>
            </div>

            <div className="form-row-two">
              <div className="field">
                <label className="field-label" htmlFor="personal-email">
                  Email
                </label>
                <input
                  id="personal-email"
                  type="email"
                  className="field-input"
                  value={personal.email || ''}
                  onChange={(e) => onUpdatePersonal?.('email', e.target.value)}
                  placeholder="aarav@example.com"
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="personal-phone">
                  Phone
                </label>
                <input
                  id="personal-phone"
                  type="tel"
                  className="field-input"
                  value={personal.phone || ''}
                  onChange={(e) => onUpdatePersonal?.('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="form-row-two">
              <div className="field">
                <label className="field-label" htmlFor="personal-location">
                  Location
                </label>
                <input
                  id="personal-location"
                  type="text"
                  className="field-input"
                  value={personal.location || ''}
                  onChange={(e) => onUpdatePersonal?.('location', e.target.value)}
                  placeholder="Bengaluru, India"
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="personal-linkedin">
                  LinkedIn
                </label>
                <input
                  id="personal-linkedin"
                  type="text"
                  className="field-input"
                  value={personal.linkedin || ''}
                  onChange={(e) => onUpdatePersonal?.('linkedin', e.target.value)}
                  placeholder="linkedin.com/in/aarav"
                />
              </div>
            </div>

            <div className="form-row-two">
              <div className="field">
                <label className="field-label" htmlFor="personal-github">
                  GitHub
                </label>
                <input
                  id="personal-github"
                  type="text"
                  className="field-input"
                  value={personal.github || ''}
                  onChange={(e) => onUpdatePersonal?.('github', e.target.value)}
                  placeholder="github.com/aarav"
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="personal-portfolio">
                  Portfolio
                </label>
                <input
                  id="personal-portfolio"
                  type="text"
                  className="field-input"
                  value={personal.portfolio || ''}
                  onChange={(e) => onUpdatePersonal?.('portfolio', e.target.value)}
                  placeholder="aarav.dev"
                />
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="personal-summary">
                Professional Summary
              </label>
              <textarea
                id="personal-summary"
                rows={4}
                className="field-textarea"
                value={personal.summary || ''}
                onChange={(e) => onUpdatePersonal?.('summary', e.target.value)}
                placeholder="Summarize your core engineering strengths, stack, and measurable impact..."
              />
            </div>
          </div>
        )}

        {activeTab === 'Skills' && (
          <div className="form-stack">
            <form className="inline-add-form" onSubmit={handleSkillSubmit}>
              <label className="sr-only-input" htmlFor="add-skill-input">
                Add a skill
              </label>
              <input
                id="add-skill-input"
                type="text"
                className="field-input"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="e.g. Spring Boot, React, Docker"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Add Skill
              </button>
            </form>

            <div className="section-meta-row">
              <span className="meta-count">{skills.length} skills listed</span>
              <span className="meta-hint">Click × to remove</span>
            </div>

            {skills.length === 0 ? (
              <p className="empty-state">
                No skills yet. Add skills above or click missing keywords in the ATS Analyzer.
              </p>
            ) : (
              <div className="skill-chip-list">
                {skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    <span>{skill}</span>
                    <button
                      type="button"
                      className="chip-remove-btn"
                      aria-label={`Remove ${skill}`}
                      onClick={() => onRemoveSkill?.(skill)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'Projects' && (
          <div className="form-stack">
            <div className="section-action-bar">
              <span className="meta-count">{projects.length} project(s)</span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onAddProject?.()}
              >
                + Add Project
              </button>
            </div>

            {projects.length === 0 ? (
              <p className="empty-state">
                No projects added yet. Click &ldquo;+ Add Project&rdquo; to showcase your builds.
              </p>
            ) : (
              projects.map((project, projectIndex) => {
                const projectKey = project.id || `project-${projectIndex}`;
                const bullets = Array.isArray(project.bullets) ? project.bullets : [];
                return (
                  <div key={projectKey} className="editor-card">
                    <div className="editor-card-header">
                      <span className="card-badge">Project {projectIndex + 1}</span>
                      <button
                        type="button"
                        className="btn-text-danger"
                        onClick={() => onRemoveProject?.(project.id)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="field">
                      <label className="field-label" htmlFor={`proj-title-${projectKey}`}>
                        Project Title
                      </label>
                      <input
                        id={`proj-title-${projectKey}`}
                        type="text"
                        className="field-input"
                        value={project.title || ''}
                        onChange={(e) => onUpdateProject?.(project.id, 'title', e.target.value)}
                        placeholder="Real-Time Order Matching Engine"
                      />
                    </div>

                    <div className="form-row-two">
                      <div className="field">
                        <label className="field-label" htmlFor={`proj-stack-${projectKey}`}>
                          Tech Stack
                        </label>
                        <input
                          id={`proj-stack-${projectKey}`}
                          type="text"
                          className="field-input"
                          value={project.techStack || ''}
                          onChange={(e) =>
                            onUpdateProject?.(project.id, 'techStack', e.target.value)
                          }
                          placeholder="Java, Spring Boot, PostgreSQL"
                        />
                      </div>
                      <div className="field">
                        <label className="field-label" htmlFor={`proj-link-${projectKey}`}>
                          Link
                        </label>
                        <input
                          id={`proj-link-${projectKey}`}
                          type="text"
                          className="field-input"
                          value={project.link || ''}
                          onChange={(e) => onUpdateProject?.(project.id, 'link', e.target.value)}
                          placeholder="github.com/user/repo"
                        />
                      </div>
                    </div>

                    <div className="bullets-block">
                      <div className="bullets-header">
                        <span className="field-label">Impact Bullets</span>
                        <button
                          type="button"
                          className="btn-link"
                          onClick={() => handleAddBullet(project)}
                        >
                          + Add Bullet
                        </button>
                      </div>

                      {bullets.length === 0 ? (
                        <p className="meta-hint">Add action-verb bullets with measurable metrics.</p>
                      ) : (
                        bullets.map((bullet, bulletIdx) => (
                          <div key={`${projectKey}-bullet-${bulletIdx}`} className="bullet-row">
                            <textarea
                              rows={2}
                              className="field-textarea bullet-textarea"
                              aria-label={`Project ${projectIndex + 1} bullet ${bulletIdx + 1}`}
                              value={bullet}
                              onChange={(e) =>
                                handleBulletChange(project, bulletIdx, e.target.value)
                              }
                              placeholder="Built REST APIs reducing response latency by 38%..."
                            />
                            <button
                              type="button"
                              className="btn-icon-remove"
                              aria-label={`Delete bullet ${bulletIdx + 1}`}
                              onClick={() => handleRemoveBullet(project, bulletIdx)}
                            >
                              ×
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'Education' && (
          <div className="form-stack">
            <div className="section-action-bar">
              <span className="meta-count">{education.length} education entry(ies)</span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onAddEducation?.()}
              >
                + Add Education
              </button>
            </div>

            {education.length === 0 ? (
              <p className="empty-state">
                No education entries yet. Click &ldquo;+ Add Education&rdquo; to add your degree.
              </p>
            ) : (
              education.map((edu, eduIndex) => {
                const eduKey = edu.id || `edu-${eduIndex}`;
                return (
                  <div key={eduKey} className="editor-card">
                    <div className="editor-card-header">
                      <span className="card-badge">Education {eduIndex + 1}</span>
                      <button
                        type="button"
                        className="btn-text-danger"
                        onClick={() => onRemoveEducation?.(edu.id)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="field">
                      <label className="field-label" htmlFor={`edu-degree-${eduKey}`}>
                        Degree / Program
                      </label>
                      <input
                        id={`edu-degree-${eduKey}`}
                        type="text"
                        className="field-input"
                        value={edu.degree || ''}
                        onChange={(e) => onUpdateEducation?.(edu.id, 'degree', e.target.value)}
                        placeholder="B.Tech in Computer Science"
                      />
                    </div>

                    <div className="field">
                      <label className="field-label" htmlFor={`edu-institute-${eduKey}`}>
                        Institute / University
                      </label>
                      <input
                        id={`edu-institute-${eduKey}`}
                        type="text"
                        className="field-input"
                        value={edu.institute || ''}
                        onChange={(e) => onUpdateEducation?.(edu.id, 'institute', e.target.value)}
                        placeholder="NIT Surathkal"
                      />
                    </div>

                    <div className="form-row-two">
                      <div className="field">
                        <label className="field-label" htmlFor={`edu-year-${eduKey}`}>
                          Year / Duration
                        </label>
                        <input
                          id={`edu-year-${eduKey}`}
                          type="text"
                          className="field-input"
                          value={edu.year || ''}
                          onChange={(e) => onUpdateEducation?.(edu.id, 'year', e.target.value)}
                          placeholder="2022 - 2026"
                        />
                      </div>
                      <div className="field">
                        <label className="field-label" htmlFor={`edu-score-${eduKey}`}>
                          CGPA / Score
                        </label>
                        <input
                          id={`edu-score-${eduKey}`}
                          type="text"
                          className="field-input"
                          value={edu.score || ''}
                          onChange={(e) => onUpdateEducation?.(edu.id, 'score', e.target.value)}
                          placeholder="8.9 / 10 CGPA"
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            <div className="subsection-divider" />

            <div className="certifications-section">
              <div className="section-meta-row">
                <h3 className="subsection-title">Certifications</h3>
                <span className="meta-count">{certifications.length} total</span>
              </div>

              <form className="inline-add-form" onSubmit={handleAddCertification}>
                <label className="sr-only-input" htmlFor="add-cert-input">
                  Add certification
                </label>
                <input
                  id="add-cert-input"
                  type="text"
                  className="field-input"
                  value={certInput}
                  onChange={(e) => setCertInput(e.target.value)}
                  placeholder="AWS Certified Cloud Practitioner"
                />
                <button type="submit" className="btn btn-secondary btn-sm">
                  Add
                </button>
              </form>

              {certifications.length === 0 ? (
                <p className="meta-hint">Add relevant technical certifications above.</p>
              ) : (
                <div className="cert-list">
                  {certifications.map((cert, idx) => (
                    <div key={`cert-${idx}`} className="cert-row">
                      <input
                        type="text"
                        className="field-input"
                        aria-label={`Certification ${idx + 1}`}
                        value={cert}
                        onChange={(e) => handleEditCertification(idx, e.target.value)}
                      />
                      <button
                        type="button"
                        className="btn-icon-remove"
                        aria-label={`Remove certification ${idx + 1}`}
                        onClick={() => handleRemoveCertification(idx)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
