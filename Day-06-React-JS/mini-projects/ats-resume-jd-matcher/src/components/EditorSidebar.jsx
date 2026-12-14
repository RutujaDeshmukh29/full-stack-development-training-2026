import { useState, useRef } from 'react';
import {
  compressProfileImage,
  saveCertificatePdf,
  deleteCertificatePdf,
} from '../utils/fileStorage';

const TABS = [
  { id: 'Profile', label: 'Profile' },
  { id: 'Skills', label: 'Skills' },
  { id: 'Experience', label: 'Experience' },
  { id: 'Projects', label: 'Projects' },
  { id: 'Education', label: 'Education' },
  { id: 'Milestones', label: 'Milestones' },
];

const MILESTONE_CATEGORIES = [
  'Publication',
  'Hackathon',
  'Competition',
  'Award',
  'Exhibition',
  'Leadership',
];

function createLocalId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export default function EditorSidebar({
  resume,
  onUpdatePersonal,
  onUpdatePersonalBulk,
  onAddSkill,
  onRemoveSkill,
  onAddSkillCategory,
  onUpdateSkillCategory,
  onRemoveSkillCategory,
  onAddExperience,
  onUpdateExperience,
  onRemoveExperience,
  onAddProject,
  onUpdateProject,
  onRemoveProject,
  onAddEducation,
  onUpdateEducation,
  onRemoveEducation,
  onAddMilestone,
  onUpdateMilestone,
  onRemoveMilestone,
  onAddCertification,
  onUpdateCertification,
  onRemoveCertification,
  onPreviewCertPdf,
}) {
  const [activeTab, setActiveTab] = useState('Profile');
  const [milestoneSubTab, setMilestoneSubTab] = useState('milestones');
  const [skillInput, setSkillInput] = useState('');
  const [photoBusy, setPhotoBusy] = useState(false);
  const photoInputRef = useRef(null);

  const personal = resume?.personal || {};
  const skills = Array.isArray(resume?.skills) ? resume.skills : [];
  const skillCategories = Array.isArray(resume?.skillCategories) ? resume.skillCategories : [];
  const experience = Array.isArray(resume?.experience) ? resume.experience : [];
  const projects = Array.isArray(resume?.projects) ? resume.projects : [];
  const education = Array.isArray(resume?.education) ? resume.education : [];
  const milestones = Array.isArray(resume?.milestones) ? resume.milestones : [];
  const certifications = Array.isArray(resume?.certifications) ? resume.certifications : [];

  const summaryText = String(personal.summary || '');
  const summaryWordCount = summaryText.trim() ? summaryText.trim().split(/\s+/).length : 0;

  const getTabCount = (tabId) => {
    switch (tabId) {
      case 'Skills':
        return skills.length;
      case 'Experience':
        return experience.length;
      case 'Projects':
        return projects.length;
      case 'Education':
        return education.length;
      case 'Milestones':
        return milestones.length + certifications.length;
      default:
        return null;
    }
  };

  const handlePhotoUpload = async (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;
    setPhotoBusy(true);
    try {
      const compressedDataUrl = await compressProfileImage(file, 360);
      onUpdatePersonalBulk?.({
        profileImage: compressedDataUrl,
        showProfileImage: true,
      });
    } catch (err) {
      window.alert(err?.message || 'Could not process this image file.');
    } finally {
      setPhotoBusy(false);
      if (photoInputRef.current) {
        photoInputRef.current.value = '';
      }
    }
  };

  const handleRemovePhoto = () => {
    onUpdatePersonalBulk?.({
      profileImage: '',
      showProfileImage: false,
    });
  };

  const handleSkillSubmit = (event) => {
    event.preventDefault();
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    onAddSkill?.(trimmed);
    setSkillInput('');
  };

  const handleEntryBulletChange = (updater, entry, bulletIndex, nextValue) => {
    const bullets = Array.isArray(entry.bullets) ? [...entry.bullets] : [];
    bullets[bulletIndex] = nextValue;
    updater?.(entry.id, 'bullets', bullets);
  };

  const handleEntryAddBullet = (updater, entry) => {
    const bullets = Array.isArray(entry.bullets) ? [...entry.bullets, ''] : [''];
    updater?.(entry.id, 'bullets', bullets);
  };

  const handleEntryRemoveBullet = (updater, entry, bulletIndex) => {
    const bullets = (entry.bullets || []).filter((_, idx) => idx !== bulletIndex);
    updater?.(entry.id, 'bullets', bullets);
  };

  const handleAddProjectLink = (project) => {
    const links = Array.isArray(project.links) ? [...project.links] : [];
    links.push({ id: createLocalId('lnk'), label: 'Live Demo', url: '' });
    onUpdateProject?.(project.id, 'links', links);
  };

  const handleUpdateProjectLink = (project, linkId, field, value) => {
    const links = (project.links || []).map((lnk) =>
      lnk.id === linkId ? { ...lnk, [field]: value } : lnk,
    );
    onUpdateProject?.(project.id, 'links', links);
  };

  const handleRemoveProjectLink = (project, linkId) => {
    const links = (project.links || []).filter((lnk) => lnk.id !== linkId);
    onUpdateProject?.(project.id, 'links', links);
  };

  const handleCertPdfUpload = async (cert, event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      window.alert('Please upload a valid PDF certificate file (.pdf).');
      return;
    }

    const pdfId = cert.pdfId || createLocalId('pdf');
    await saveCertificatePdf(pdfId, file);
    onUpdateCertification?.(cert.id, {
      pdfId,
      pdfFileName: file.name,
    });
    event.target.value = '';
  };

  const handleRemoveCertPdf = async (cert) => {
    if (cert.pdfId) {
      await deleteCertificatePdf(cert.pdfId);
    }
    onUpdateCertification?.(cert.id, {
      pdfId: '',
      pdfFileName: '',
    });
  };

  const renderBulletsBlock = (entry, entryIdx, labelPrefix, updater) => {
    const bullets = Array.isArray(entry.bullets) ? entry.bullets : [];
    const entryKey = entry.id || `${labelPrefix}-${entryIdx}`;

    return (
      <div className="bullets-block">
        <div className="bullets-header">
          <span className="field-label">Impact Bullets</span>
          <button
            type="button"
            className="btn-link"
            onClick={() => handleEntryAddBullet(updater, entry)}
          >
            + Add Bullet
          </button>
        </div>

        {bullets.length === 0 ? (
          <p className="meta-hint">Add action-verb bullets with measurable outcomes.</p>
        ) : (
          bullets.map((bullet, bulletIdx) => (
            <div key={`${entryKey}-bullet-${bulletIdx}`} className="bullet-row">
              <textarea
                rows={2}
                className="field-textarea bullet-textarea"
                aria-label={`${labelPrefix} ${entryIdx + 1} bullet ${bulletIdx + 1}`}
                value={bullet}
                onChange={(e) =>
                  handleEntryBulletChange(updater, entry, bulletIdx, e.target.value)
                }
                placeholder="Built and deployed scalable APIs reducing latency by 35%..."
              />
              <button
                type="button"
                className="btn-icon-remove"
                aria-label={`Delete bullet ${bulletIdx + 1}`}
                onClick={() => handleEntryRemoveBullet(updater, entry, bulletIdx)}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    );
  };

  return (
    <aside className="editor-sidebar panel no-print" aria-label="Resume Editor">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Resume Builder</h2>
          <p className="panel-subtitle">Edit any section to update your live A4 studio</p>
        </div>
      </div>

      <nav className="editor-tabs" role="tablist" aria-label="Resume sections">
        {TABS.map((tab) => {
          const count = getTabCount(tab.id);
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`editor-tab ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.label}</span>
              {count !== null && <span className="editor-tab-count">{count}</span>}
            </button>
          );
        })}
      </nav>

      <div className="editor-body">
        {activeTab === 'Profile' && (
          <div className="form-stack">
            <div className="photo-studio-card">
              <div className="photo-studio-top">
                <div className="photo-avatar-box">
                  {personal.profileImage ? (
                    <img
                      src={personal.profileImage}
                      alt="Profile preview"
                      className="photo-avatar-img"
                    />
                  ) : (
                    <span className="photo-avatar-placeholder" aria-hidden="true">
                      {(personal.fullName || 'R').trim().charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="photo-studio-copy">
                  <span className="field-label">Profile Photo (Optional)</span>
                  <p className="meta-hint">
                    Choose With Photo or Classic ATS No-Photo header anytime.
                  </p>
                  <div className="photo-studio-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => photoInputRef.current?.click()}
                      disabled={photoBusy}
                    >
                      {photoBusy
                        ? 'Processing...'
                        : personal.profileImage
                          ? 'Change Photo'
                          : 'Upload Photo'}
                    </button>
                    {personal.profileImage && (
                      <button
                        type="button"
                        className="btn-text-danger"
                        onClick={handleRemovePhoto}
                      >
                        Remove
                      </button>
                    )}
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      className="sr-only-input"
                      aria-label="Upload profile photo"
                      onChange={handlePhotoUpload}
                    />
                  </div>
                </div>
              </div>

              <div className="photo-layout-toggle" role="group" aria-label="Resume header photo mode">
                <button
                  type="button"
                  className={`photo-mode-btn ${!personal.showProfileImage ? 'is-active' : ''}`}
                  onClick={() => onUpdatePersonal?.('showProfileImage', false)}
                >
                  Without Photo (Classic)
                </button>
                <button
                  type="button"
                  className={`photo-mode-btn ${personal.showProfileImage ? 'is-active' : ''}`}
                  onClick={() => {
                    if (!personal.profileImage) {
                      photoInputRef.current?.click();
                    } else {
                      onUpdatePersonal?.('showProfileImage', true);
                    }
                  }}
                >
                  With Profile Photo
                </button>
              </div>
            </div>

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
                  placeholder="Rutuja Deshmukh"
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="personal-role">
                  Target Role / Headline
                </label>
                <input
                  id="personal-role"
                  type="text"
                  className="field-input"
                  value={personal.role || ''}
                  onChange={(e) => onUpdatePersonal?.('role', e.target.value)}
                  placeholder="Aspiring AI Engineer"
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
                  placeholder="rutuja@example.com"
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
                  placeholder="+91 99603 10522"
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
                  placeholder="Nashik, Maharashtra, India"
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
                  placeholder="linkedin.com/in/rutuja-deshmukh29"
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
                  placeholder="github.com/RutujaDeshmukh29"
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
                  placeholder="rutuja-portfolio-two.vercel.app"
                />
              </div>
            </div>

            <div className="field">
              <div className="section-meta-row">
                <label className="field-label" htmlFor="personal-summary">
                  Professional Summary
                </label>
                <span className="meta-hint">
                  {summaryWordCount} words · {summaryText.length} chars
                </span>
              </div>
              <textarea
                id="personal-summary"
                rows={8}
                className="field-textarea summary-textarea-lg"
                value={summaryText}
                onChange={(e) => onUpdatePersonal?.('summary', e.target.value)}
                placeholder="Summarize your academic background, engineering stack, hands-on internships/projects, and career goals..."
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
                placeholder="e.g. LangGraph, FastAPI, Docker"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Add Skill
              </button>
            </form>

            <div className="section-meta-row">
              <span className="meta-count">{skills.length} skill tags listed</span>
              <span className="meta-hint">Click × to remove</span>
            </div>

            {skills.length === 0 ? (
              <p className="empty-state">
                No skill tags yet. Add skills above or click missing keywords in the ATS Matcher.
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

            <div className="subsection-divider" />

            <div className="section-action-bar">
              <div>
                <h3 className="subsection-title">Categorized Skill Groups</h3>
                <p className="meta-hint">Groups skills by domain on the resume when added</p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onAddSkillCategory?.()}
              >
                + Add Group
              </button>
            </div>

            {skillCategories.length === 0 ? (
              <p className="meta-hint">
                Optional: group skills into categories like &ldquo;AI / Generative AI&rdquo;,
                &ldquo;Backend&rdquo;, or &ldquo;Databases&rdquo;.
              </p>
            ) : (
              skillCategories.map((group, gIdx) => (
                <div key={group.id || `cat-${gIdx}`} className="editor-card">
                  <div className="editor-card-header">
                    <span className="card-badge">Group {gIdx + 1}</span>
                    <button
                      type="button"
                      className="btn-text-danger"
                      onClick={() => onRemoveSkillCategory?.(group.id)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor={`cat-name-${group.id}`}>
                      Category Name
                    </label>
                    <input
                      id={`cat-name-${group.id}`}
                      type="text"
                      className="field-input"
                      value={group.category || ''}
                      onChange={(e) =>
                        onUpdateSkillCategory?.(group.id, 'category', e.target.value)
                      }
                      placeholder="AI / Generative AI"
                    />
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor={`cat-items-${group.id}`}>
                      Comma-Separated Skills
                    </label>
                    <textarea
                      id={`cat-items-${group.id}`}
                      rows={2}
                      className="field-textarea"
                      value={group.items || ''}
                      onChange={(e) =>
                        onUpdateSkillCategory?.(group.id, 'items', e.target.value)
                      }
                      placeholder="Python, LangChain, LangGraph, RAG, FastAPI"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'Experience' && (
          <div className="form-stack">
            <div className="section-action-bar">
              <span className="meta-count">{experience.length} experience entry(ies)</span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onAddExperience?.()}
              >
                + Add Experience
              </button>
            </div>

            {experience.length === 0 ? (
              <p className="empty-state">
                Add internships, freelance client projects, or part-time roles here.
              </p>
            ) : (
              experience.map((exp, expIdx) => {
                const expKey = exp.id || `exp-${expIdx}`;
                return (
                  <div key={expKey} className="editor-card">
                    <div className="editor-card-header">
                      <span className="card-badge">Experience {expIdx + 1}</span>
                      <button
                        type="button"
                        className="btn-text-danger"
                        onClick={() => onRemoveExperience?.(exp.id)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="field">
                      <label className="field-label" htmlFor={`exp-title-${expKey}`}>
                        Role / Position Title
                      </label>
                      <input
                        id={`exp-title-${expKey}`}
                        type="text"
                        className="field-input"
                        value={exp.title || ''}
                        onChange={(e) => onUpdateExperience?.(exp.id, 'title', e.target.value)}
                        placeholder="Python Application Development Intern"
                      />
                    </div>

                    <div className="field">
                      <label className="field-label" htmlFor={`exp-org-${expKey}`}>
                        Company / Client Organization
                      </label>
                      <input
                        id={`exp-org-${expKey}`}
                        type="text"
                        className="field-input"
                        value={exp.organization || ''}
                        onChange={(e) =>
                          onUpdateExperience?.(exp.id, 'organization', e.target.value)
                        }
                        placeholder="ProWorld Technology Pvt. Ltd."
                      />
                    </div>

                    <div className="form-row-two">
                      <div className="field">
                        <label className="field-label" htmlFor={`exp-duration-${expKey}`}>
                          Duration
                        </label>
                        <input
                          id={`exp-duration-${expKey}`}
                          type="text"
                          className="field-input"
                          value={exp.duration || ''}
                          onChange={(e) =>
                            onUpdateExperience?.(exp.id, 'duration', e.target.value)
                          }
                          placeholder="June 2025 – August 2025"
                        />
                      </div>
                      <div className="field">
                        <label className="field-label" htmlFor={`exp-location-${expKey}`}>
                          Type / Location
                        </label>
                        <input
                          id={`exp-location-${expKey}`}
                          type="text"
                          className="field-input"
                          value={exp.location || ''}
                          onChange={(e) =>
                            onUpdateExperience?.(exp.id, 'location', e.target.value)
                          }
                          placeholder="Internship / Remote"
                        />
                      </div>
                    </div>

                    {renderBulletsBlock(exp, expIdx, 'Experience', onUpdateExperience)}
                  </div>
                );
              })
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
                const links = Array.isArray(project.links) ? project.links : [];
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
                        placeholder="AI Multi-Agent Research Workspace"
                      />
                    </div>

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
                        placeholder="Next.js, FastAPI, LangGraph, PostgreSQL"
                      />
                    </div>

                    <div className="links-block">
                      <div className="bullets-header">
                        <span className="field-label">
                          Project Links ({links.length})
                        </span>
                        <button
                          type="button"
                          className="btn-link"
                          onClick={() => handleAddProjectLink(project)}
                        >
                          + Add Link
                        </button>
                      </div>

                      {links.length === 0 ? (
                        <p className="meta-hint">
                          Add GitHub, Live Demo, Android App, or Paper URLs.
                        </p>
                      ) : (
                        links.map((lnk, linkIdx) => (
                          <div key={lnk.id || `${projectKey}-lnk-${linkIdx}`} className="project-link-row">
                            <input
                              type="text"
                              className="field-input link-label-input"
                              aria-label={`Project ${projectIndex + 1} link ${linkIdx + 1} label`}
                              value={lnk.label || ''}
                              onChange={(e) =>
                                handleUpdateProjectLink(project, lnk.id, 'label', e.target.value)
                              }
                              placeholder="GitHub"
                            />
                            <input
                              type="text"
                              className="field-input link-url-input"
                              aria-label={`Project ${projectIndex + 1} link ${linkIdx + 1} URL`}
                              value={lnk.url || ''}
                              onChange={(e) =>
                                handleUpdateProjectLink(project, lnk.id, 'url', e.target.value)
                              }
                              placeholder="https://github.com/..."
                            />
                            <button
                              type="button"
                              className="btn-icon-remove"
                              aria-label={`Remove link ${linkIdx + 1}`}
                              onClick={() => handleRemoveProjectLink(project, lnk.id)}
                            >
                              ×
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {renderBulletsBlock(project, projectIndex, 'Project', onUpdateProject)}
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
                No education entries yet. Click &ldquo;+ Add Education&rdquo; to add your degrees.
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
                        placeholder="B.E. Artificial Intelligence & Data Science"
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
                        onChange={(e) =>
                          onUpdateEducation?.(edu.id, 'institute', e.target.value)
                        }
                        placeholder="MET League of Colleges, Nashik"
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
                          placeholder="Expected 2029"
                        />
                      </div>
                      <div className="field">
                        <label className="field-label" htmlFor={`edu-score-${eduKey}`}>
                          CGPA / Percentage / Status
                        </label>
                        <input
                          id={`edu-score-${eduKey}`}
                          type="text"
                          className="field-input"
                          value={edu.score || ''}
                          onChange={(e) => onUpdateEducation?.(edu.id, 'score', e.target.value)}
                          placeholder="89.76%"
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'Milestones' && (
          <div className="form-stack">
            <div className="subtab-switcher" role="tablist" aria-label="Milestones and Certifications">
              <button
                type="button"
                role="tab"
                aria-selected={milestoneSubTab === 'milestones'}
                className={`subtab-btn ${milestoneSubTab === 'milestones' ? 'is-active' : ''}`}
                onClick={() => setMilestoneSubTab('milestones')}
              >
                Research &amp; Achievements ({milestones.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={milestoneSubTab === 'certifications'}
                className={`subtab-btn ${milestoneSubTab === 'certifications' ? 'is-active' : ''}`}
                onClick={() => setMilestoneSubTab('certifications')}
              >
                Certifications &amp; PDFs ({certifications.length})
              </button>
            </div>

            {milestoneSubTab === 'milestones' && (
              <>
                <div className="section-action-bar">
                  <span className="meta-count">{milestones.length} milestone(s)</span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onAddMilestone?.()}
                  >
                    + Add Milestone
                  </button>
                </div>

                {milestones.length === 0 ? (
                  <p className="empty-state">
                    Add research papers, hackathons, competitions, and awards here.
                  </p>
                ) : (
                  milestones.map((mile, mIdx) => {
                    const mileKey = mile.id || `mile-${mIdx}`;
                    return (
                      <div key={mileKey} className="editor-card">
                        <div className="editor-card-header">
                          <span className="card-badge">Milestone {mIdx + 1}</span>
                          <button
                            type="button"
                            className="btn-text-danger"
                            onClick={() => onRemoveMilestone?.(mile.id)}
                          >
                            Remove
                          </button>
                        </div>

                        <div className="form-row-two">
                          <div className="field">
                            <label className="field-label" htmlFor={`mile-cat-${mileKey}`}>
                              Category
                            </label>
                            <select
                              id={`mile-cat-${mileKey}`}
                              className="field-input"
                              value={mile.category || 'Achievement'}
                              onChange={(e) =>
                                onUpdateMilestone?.(mile.id, 'category', e.target.value)
                              }
                            >
                              {MILESTONE_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="field">
                            <label className="field-label" htmlFor={`mile-year-${mileKey}`}>
                              Year / Date
                            </label>
                            <input
                              id={`mile-year-${mileKey}`}
                              type="text"
                              className="field-input"
                              value={mile.year || ''}
                              onChange={(e) =>
                                onUpdateMilestone?.(mile.id, 'year', e.target.value)
                              }
                              placeholder="2026"
                            />
                          </div>
                        </div>

                        <div className="field">
                          <label className="field-label" htmlFor={`mile-title-${mileKey}`}>
                            Title
                          </label>
                          <input
                            id={`mile-title-${mileKey}`}
                            type="text"
                            className="field-input"
                            value={mile.title || ''}
                            onChange={(e) =>
                              onUpdateMilestone?.(mile.id, 'title', e.target.value)
                            }
                            placeholder="Research Publication — IJARCCE"
                          />
                        </div>

                        <div className="field">
                          <label className="field-label" htmlFor={`mile-org-${mileKey}`}>
                            Organizer / Journal
                          </label>
                          <input
                            id={`mile-org-${mileKey}`}
                            type="text"
                            className="field-input"
                            value={mile.organizer || ''}
                            onChange={(e) =>
                              onUpdateMilestone?.(mile.id, 'organizer', e.target.value)
                            }
                            placeholder="MET Bhujbal Knowledge City"
                          />
                        </div>

                        <div className="field">
                          <label className="field-label" htmlFor={`mile-link-${mileKey}`}>
                            Link (Optional)
                          </label>
                          <input
                            id={`mile-link-${mileKey}`}
                            type="text"
                            className="field-input"
                            value={mile.link || ''}
                            onChange={(e) =>
                              onUpdateMilestone?.(mile.id, 'link', e.target.value)
                            }
                            placeholder="https://ijarcce.com/..."
                          />
                        </div>

                        <div className="field">
                          <label className="field-label" htmlFor={`mile-desc-${mileKey}`}>
                            Summary
                          </label>
                          <textarea
                            id={`mile-desc-${mileKey}`}
                            rows={2}
                            className="field-textarea"
                            value={mile.description || ''}
                            onChange={(e) =>
                              onUpdateMilestone?.(mile.id, 'description', e.target.value)
                            }
                            placeholder="Published paper / role in 24H hackathon..."
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </>
            )}

            {milestoneSubTab === 'certifications' && (
              <>
                <div className="section-action-bar">
                  <span className="meta-count">{certifications.length} certification(s)</span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onAddCertification?.()}
                  >
                    + Add Certification
                  </button>
                </div>

                {certifications.length === 0 ? (
                  <p className="empty-state">
                    Add certifications and attach verified PDF certificates here.
                  </p>
                ) : (
                  certifications.map((cert, cIdx) => {
                    const certKey = cert.id || `cert-${cIdx}`;
                    return (
                      <div key={certKey} className="editor-card">
                        <div className="editor-card-header">
                          <span className="card-badge">Certificate {cIdx + 1}</span>
                          <button
                            type="button"
                            className="btn-text-danger"
                            onClick={() => onRemoveCertification?.(cert.id)}
                          >
                            Remove
                          </button>
                        </div>

                        <div className="field">
                          <label className="field-label" htmlFor={`cert-name-${certKey}`}>
                            Certificate Name
                          </label>
                          <input
                            id={`cert-name-${certKey}`}
                            type="text"
                            className="field-input"
                            value={cert.name || ''}
                            onChange={(e) =>
                              onUpdateCertification?.(cert.id, { name: e.target.value })
                            }
                            placeholder="Build AI Agents using LangGraph"
                          />
                        </div>

                        <div className="form-row-two">
                          <div className="field">
                            <label className="field-label" htmlFor={`cert-issuer-${certKey}`}>
                              Issuer
                            </label>
                            <input
                              id={`cert-issuer-${certKey}`}
                              type="text"
                              className="field-input"
                              value={cert.issuer || ''}
                              onChange={(e) =>
                                onUpdateCertification?.(cert.id, { issuer: e.target.value })
                              }
                              placeholder="Google Cloud / AWS"
                            />
                          </div>
                          <div className="field">
                            <label className="field-label" htmlFor={`cert-date-${certKey}`}>
                              Year / Date
                            </label>
                            <input
                              id={`cert-date-${certKey}`}
                              type="text"
                              className="field-input"
                              value={cert.date || ''}
                              onChange={(e) =>
                                onUpdateCertification?.(cert.id, { date: e.target.value })
                              }
                              placeholder="2026"
                            />
                          </div>
                        </div>

                        <div className="field">
                          <label className="field-label" htmlFor={`cert-url-${certKey}`}>
                            Credential URL (Optional)
                          </label>
                          <input
                            id={`cert-url-${certKey}`}
                            type="text"
                            className="field-input"
                            value={cert.credentialUrl || ''}
                            onChange={(e) =>
                              onUpdateCertification?.(cert.id, { credentialUrl: e.target.value })
                            }
                            placeholder="https://coursera.org/verify/..."
                          />
                        </div>

                        <div className="cert-pdf-upload-row">
                          <label className="btn btn-secondary btn-sm cert-upload-label">
                            <span>{cert.pdfFileName ? 'Replace PDF' : 'Upload PDF Certificate'}</span>
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              className="sr-only-input"
                              aria-label={`Upload PDF certificate for ${cert.name || `Certificate ${cIdx + 1}`}`}
                              onChange={(e) => handleCertPdfUpload(cert, e)}
                            />
                          </label>

                          {cert.pdfFileName && (
                            <div className="cert-pdf-pill">
                              <span className="cert-pdf-name" title={cert.pdfFileName}>
                                PDF: {cert.pdfFileName}
                              </span>
                              <button
                                type="button"
                                className="btn-link"
                                onClick={() => onPreviewCertPdf?.(cert)}
                              >
                                Preview
                              </button>
                              <button
                                type="button"
                                className="btn-text-danger"
                                onClick={() => handleRemoveCertPdf(cert)}
                              >
                                Clear
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
