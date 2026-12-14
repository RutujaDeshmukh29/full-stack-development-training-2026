import { useState, useEffect, useMemo, useRef } from 'react';
import { SAMPLE_RESUME, FULLSTACK_SAMPLE_RESUME, SAMPLE_JDS } from './data/sampleResume';
import { analyzeAts } from './utils/atsAnalyzer';
import { getCertificatePdfUrl, deleteCertificatePdf } from './utils/fileStorage';
import HeaderBar from './components/HeaderBar';
import EditorSidebar from './components/EditorSidebar';
import AtsAnalyzer from './components/AtsAnalyzer';
import ResumePreview from './components/ResumePreview';
import './styles/editor.css';
import './styles/preview.css';

const RESUME_STORAGE_KEY = 'skillsight_resume_v2';
const LEGACY_STORAGE_KEY = 'skillsight_resume_v1';
const THEME_STORAGE_KEY = 'skillsight_theme_v1';

const EMPTY_RESUME = {
  personal: {
    fullName: '',
    role: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
    profileImage: '',
    showProfileImage: false,
    summary: '',
  },
  skills: [],
  skillCategories: [],
  experience: [],
  projects: [],
  education: [],
  milestones: [],
  certifications: [],
};

function createUniqueId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function cloneData(value) {
  if (typeof structuredClone === 'function') {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
}

function normalizeProjectLinks(proj, projIndex) {
  if (Array.isArray(proj?.links)) {
    return proj.links.map((lnk, lIdx) => ({
      id: lnk?.id ? String(lnk.id) : createUniqueId(`lnk-${projIndex}-${lIdx}`),
      label: String(lnk?.label || ''),
      url: String(lnk?.url || ''),
    }));
  }
  if (proj?.link && String(proj.link).trim()) {
    return [
      {
        id: createUniqueId(`lnk-${projIndex}-0`),
        label: 'GitHub',
        url: String(proj.link).trim(),
      },
    ];
  }
  return [];
}

function normalizeResume(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const personal = source.personal && typeof source.personal === 'object' ? source.personal : {};
  const profileImage = String(personal.profileImage || '');

  return {
    personal: {
      fullName: String(personal.fullName || ''),
      role: String(personal.role || ''),
      email: String(personal.email || ''),
      phone: String(personal.phone || ''),
      location: String(personal.location || ''),
      linkedin: String(personal.linkedin || ''),
      github: String(personal.github || ''),
      portfolio: String(personal.portfolio || ''),
      profileImage,
      showProfileImage:
        typeof personal.showProfileImage === 'boolean'
          ? personal.showProfileImage
          : Boolean(profileImage),
      summary: String(personal.summary || ''),
    },
    skills: Array.isArray(source.skills) ? source.skills.map((s) => String(s)) : [],
    skillCategories: Array.isArray(source.skillCategories)
      ? source.skillCategories.map((cat, idx) => ({
          id: cat?.id ? String(cat.id) : createUniqueId(`cat-${idx}`),
          category: String(cat?.category || ''),
          items: String(cat?.items || ''),
        }))
      : [],
    experience: Array.isArray(source.experience)
      ? source.experience.map((exp, idx) => ({
          id: exp?.id ? String(exp.id) : createUniqueId(`exp-${idx}`),
          title: String(exp?.title || ''),
          organization: String(exp?.organization || ''),
          duration: String(exp?.duration || ''),
          location: String(exp?.location || ''),
          bullets: Array.isArray(exp?.bullets) ? exp.bullets.map((b) => String(b)) : [],
        }))
      : [],
    projects: Array.isArray(source.projects)
      ? source.projects.map((proj, index) => ({
          id: proj?.id ? String(proj.id) : createUniqueId(`proj-${index}`),
          title: String(proj?.title || ''),
          techStack: String(proj?.techStack || ''),
          links: normalizeProjectLinks(proj, index),
          bullets: Array.isArray(proj?.bullets) ? proj.bullets.map((b) => String(b)) : [],
        }))
      : [],
    education: Array.isArray(source.education)
      ? source.education.map((edu, index) => ({
          id: edu?.id ? String(edu.id) : createUniqueId(`edu-${index}`),
          degree: String(edu?.degree || ''),
          institute: String(edu?.institute || ''),
          year: String(edu?.year || ''),
          score: String(edu?.score || ''),
        }))
      : [],
    milestones: Array.isArray(source.milestones)
      ? source.milestones.map((mile, idx) => ({
          id: mile?.id ? String(mile.id) : createUniqueId(`mile-${idx}`),
          title: String(mile?.title || ''),
          category: String(mile?.category || 'Achievement'),
          organizer: String(mile?.organizer || ''),
          year: String(mile?.year || ''),
          link: String(mile?.link || ''),
          description: String(mile?.description || ''),
        }))
      : [],
    certifications: Array.isArray(source.certifications)
      ? source.certifications.map((cert, idx) =>
          typeof cert === 'string'
            ? {
                id: createUniqueId(`cert-${idx}`),
                name: cert,
                issuer: '',
                date: '',
                credentialUrl: '',
                pdfFileName: '',
                pdfId: '',
              }
            : {
                id: cert?.id ? String(cert.id) : createUniqueId(`cert-${idx}`),
                name: String(cert?.name || ''),
                issuer: String(cert?.issuer || ''),
                date: String(cert?.date || ''),
                credentialUrl: String(cert?.credentialUrl || ''),
                pdfFileName: String(cert?.pdfFileName || ''),
                pdfId: String(cert?.pdfId || ''),
              },
        )
      : [],
  };
}

function loadInitialResume() {
  try {
    const savedV2 = localStorage.getItem(RESUME_STORAGE_KEY);
    if (savedV2) {
      const parsed = JSON.parse(savedV2);
      if (parsed && typeof parsed === 'object' && parsed.personal) {
        return normalizeResume(parsed);
      }
    }
    const savedV1 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (savedV1) {
      const parsed = JSON.parse(savedV1);
      if (parsed && typeof parsed === 'object' && parsed.personal) {
        return normalizeResume(parsed);
      }
    }
  } catch {
    // Ignore storage errors and fall back to sample data
  }
  return cloneData(SAMPLE_RESUME);
}

function loadInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage errors and default to light mode
  }
  return 'light';
}

export default function App() {
  const [resume, setResume] = useState(loadInitialResume);
  const [jobDescription, setJobDescription] = useState(() => SAMPLE_JDS[0]?.text || '');
  const [theme, setTheme] = useState(loadInitialTheme);
  const [template, setTemplate] = useState('executive');
  const [accent, setAccent] = useState('emerald');
  const [pdfPreviewModal, setPdfPreviewModal] = useState(null);
  const activePdfUrlRef = useRef('');

  useEffect(() => {
    try {
      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // Ignore storage quota errors
    }
  }, [resume]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  useEffect(
    () => () => {
      if (activePdfUrlRef.current) {
        URL.revokeObjectURL(activePdfUrlRef.current);
      }
    },
    [],
  );

  const analysis = useMemo(
    () => analyzeAts(resume, jobDescription),
    [resume, jobDescription],
  );

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLoadSample = () => {
    setResume(cloneData(SAMPLE_RESUME));
  };

  const handleLoadFullStackSample = () => {
    setResume(cloneData(FULLSTACK_SAMPLE_RESUME));
  };

  const handleReset = () => {
    setResume(cloneData(EMPTY_RESUME));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'skillsight-resume.json';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object' || !parsed.personal) {
          throw new Error('Invalid resume JSON structure');
        }
        setResume(normalizeResume(parsed));
      } catch {
        window.alert('Invalid JSON file. Please import a valid SkillSight resume JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleUpdatePersonal = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  const handleUpdatePersonalBulk = (patch) => {
    setResume((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        ...patch,
      },
    }));
  };

  const handleAddSkill = (skillText) => {
    const trimmed = String(skillText || '').trim();
    if (!trimmed) return;

    setResume((prev) => {
      const exists = prev.skills.some(
        (existing) => existing.trim().toLowerCase() === trimmed.toLowerCase(),
      );
      if (exists) return prev;
      return {
        ...prev,
        skills: [...prev.skills, trimmed],
      };
    });
  };

  const handleRemoveSkill = (skillToRemove) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    }));
  };

  const handleAddSkillCategory = () => {
    setResume((prev) => ({
      ...prev,
      skillCategories: [
        ...(prev.skillCategories || []),
        {
          id: createUniqueId('cat'),
          category: '',
          items: '',
        },
      ],
    }));
  };

  const handleUpdateSkillCategory = (catId, field, value) => {
    setResume((prev) => ({
      ...prev,
      skillCategories: (prev.skillCategories || []).map((cat) =>
        cat.id === catId ? { ...cat, [field]: value } : cat,
      ),
    }));
  };

  const handleRemoveSkillCategory = (catId) => {
    setResume((prev) => ({
      ...prev,
      skillCategories: (prev.skillCategories || []).filter((cat) => cat.id !== catId),
    }));
  };

  const handleAddExperience = () => {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...(prev.experience || []),
        {
          id: createUniqueId('exp'),
          title: '',
          organization: '',
          duration: '',
          location: '',
          bullets: [''],
        },
      ],
    }));
  };

  const handleUpdateExperience = (expId, field, value) => {
    setResume((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((exp) =>
        exp.id === expId ? { ...exp, [field]: value } : exp,
      ),
    }));
  };

  const handleRemoveExperience = (expId) => {
    setResume((prev) => ({
      ...prev,
      experience: (prev.experience || []).filter((exp) => exp.id !== expId),
    }));
  };

  const handleAddProject = () => {
    setResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: createUniqueId('proj'),
          title: '',
          techStack: '',
          links: [{ id: createUniqueId('lnk'), label: 'GitHub', url: '' }],
          bullets: [''],
        },
      ],
    }));
  };

  const handleUpdateProject = (projectId, field, value) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
        project.id === projectId ? { ...project, [field]: value } : project,
      ),
    }));
  };

  const handleRemoveProject = (projectId) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((project) => project.id !== projectId),
    }));
  };

  const handleAddEducation = () => {
    setResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: createUniqueId('edu'),
          degree: '',
          institute: '',
          year: '',
          score: '',
        },
      ],
    }));
  };

  const handleUpdateEducation = (eduId, field, value) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === eduId ? { ...edu, [field]: value } : edu,
      ),
    }));
  };

  const handleRemoveEducation = (eduId) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== eduId),
    }));
  };

  const handleAddMilestone = () => {
    setResume((prev) => ({
      ...prev,
      milestones: [
        ...(prev.milestones || []),
        {
          id: createUniqueId('mile'),
          title: '',
          category: 'Hackathon',
          organizer: '',
          year: '',
          link: '',
          description: '',
        },
      ],
    }));
  };

  const handleUpdateMilestone = (mileId, field, value) => {
    setResume((prev) => ({
      ...prev,
      milestones: (prev.milestones || []).map((mile) =>
        mile.id === mileId ? { ...mile, [field]: value } : mile,
      ),
    }));
  };

  const handleRemoveMilestone = (mileId) => {
    setResume((prev) => ({
      ...prev,
      milestones: (prev.milestones || []).filter((mile) => mile.id !== mileId),
    }));
  };

  const handleAddCertification = (initial = {}) => {
    setResume((prev) => ({
      ...prev,
      certifications: [
        ...(prev.certifications || []),
        {
          id: createUniqueId('cert'),
          name: String(initial.name || ''),
          issuer: String(initial.issuer || ''),
          date: String(initial.date || ''),
          credentialUrl: String(initial.credentialUrl || ''),
          pdfFileName: String(initial.pdfFileName || ''),
          pdfId: String(initial.pdfId || ''),
        },
      ],
    }));
  };

  const handleUpdateCertification = (certId, patch) => {
    setResume((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).map((cert) =>
        cert.id === certId ? { ...cert, ...patch } : cert,
      ),
    }));
  };

  const handleRemoveCertification = (certId) => {
    const target = (resume.certifications || []).find((c) => c.id === certId);
    if (target?.pdfId) {
      deleteCertificatePdf(target.pdfId);
    }
    setResume((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).filter((cert) => cert.id !== certId),
    }));
  };

  const handleOpenCertPdf = async (cert) => {
    if (!cert?.pdfId) return;
    const record = await getCertificatePdfUrl(cert.pdfId);
    if (!record?.url) {
      window.alert(
        'This certificate PDF was stored in another browser session or cleared. Re-upload the PDF file to preview it.',
      );
      return;
    }
    if (activePdfUrlRef.current) {
      URL.revokeObjectURL(activePdfUrlRef.current);
    }
    activePdfUrlRef.current = record.url;
    setPdfPreviewModal({
      title: cert.name || record.name || 'Certificate PDF',
      fileName: cert.pdfFileName || record.name,
      url: record.url,
    });
  };

  const handleCloseCertPdf = () => {
    if (activePdfUrlRef.current) {
      URL.revokeObjectURL(activePdfUrlRef.current);
      activePdfUrlRef.current = '';
    }
    setPdfPreviewModal(null);
  };

  return (
    <div className="app-shell" data-accent={accent}>
      <HeaderBar
        atsScore={analysis.score}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        template={template}
        onTemplateChange={setTemplate}
        accent={accent}
        onAccentChange={setAccent}
        onLoadSample={handleLoadSample}
        onLoadFullStackSample={handleLoadFullStackSample}
        onReset={handleReset}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onPrintPdf={handlePrintPdf}
      />

      <main className="workspace-grid">
        <EditorSidebar
          resume={resume}
          onUpdatePersonal={handleUpdatePersonal}
          onUpdatePersonalBulk={handleUpdatePersonalBulk}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}
          onAddSkillCategory={handleAddSkillCategory}
          onUpdateSkillCategory={handleUpdateSkillCategory}
          onRemoveSkillCategory={handleRemoveSkillCategory}
          onAddExperience={handleAddExperience}
          onUpdateExperience={handleUpdateExperience}
          onRemoveExperience={handleRemoveExperience}
          onAddProject={handleAddProject}
          onUpdateProject={handleUpdateProject}
          onRemoveProject={handleRemoveProject}
          onAddEducation={handleAddEducation}
          onUpdateEducation={handleUpdateEducation}
          onRemoveEducation={handleRemoveEducation}
          onAddMilestone={handleAddMilestone}
          onUpdateMilestone={handleUpdateMilestone}
          onRemoveMilestone={handleRemoveMilestone}
          onAddCertification={handleAddCertification}
          onUpdateCertification={handleUpdateCertification}
          onRemoveCertification={handleRemoveCertification}
          onPreviewCertPdf={handleOpenCertPdf}
        />

        <ResumePreview
          resume={resume}
          template={template}
          accent={accent}
          onPreviewCertPdf={handleOpenCertPdf}
        />

        <AtsAnalyzer
          analysis={analysis}
          jobDescription={jobDescription}
          onJdChange={setJobDescription}
          sampleJds={SAMPLE_JDS}
          onAddMissingSkill={handleAddSkill}
        />
      </main>

      {pdfPreviewModal && (
        <div
          className="pdf-modal-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate PDF preview: ${pdfPreviewModal.title}`}
          onClick={handleCloseCertPdf}
        >
          <div className="pdf-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="pdf-modal-header">
              <div>
                <h3 className="pdf-modal-title">{pdfPreviewModal.title}</h3>
                <span className="pdf-modal-subtitle">{pdfPreviewModal.fileName}</span>
              </div>
              <div className="pdf-modal-actions">
                <a
                  href={pdfPreviewModal.url}
                  download={pdfPreviewModal.fileName || 'certificate.pdf'}
                  className="btn btn-secondary btn-sm"
                >
                  Download PDF
                </a>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleCloseCertPdf}
                >
                  Close
                </button>
              </div>
            </div>
            <iframe
              title={pdfPreviewModal.title}
              src={pdfPreviewModal.url}
              className="pdf-modal-frame"
            />
          </div>
        </div>
      )}
    </div>
  );
}
