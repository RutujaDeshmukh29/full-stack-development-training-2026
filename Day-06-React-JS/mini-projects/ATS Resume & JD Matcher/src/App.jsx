import { useState, useEffect, useMemo } from 'react';
import { SAMPLE_RESUME, SAMPLE_JDS } from './data/sampleResume';
import { analyzeAts } from './utils/atsAnalyzer';
import HeaderBar from './components/HeaderBar';
import EditorSidebar from './components/EditorSidebar';
import AtsAnalyzer from './components/AtsAnalyzer';
import ResumePreview from './components/ResumePreview';
import './styles/editor.css';
import './styles/preview.css';

const RESUME_STORAGE_KEY = 'skillsight_resume_v1';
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
    summary: '',
  },
  skills: [],
  projects: [],
  education: [],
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

function normalizeResume(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const personal = source.personal && typeof source.personal === 'object' ? source.personal : {};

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
      summary: String(personal.summary || ''),
    },
    skills: Array.isArray(source.skills) ? source.skills.map((s) => String(s)) : [],
    projects: Array.isArray(source.projects)
      ? source.projects.map((proj, index) => ({
          id: proj?.id ? String(proj.id) : createUniqueId(`proj-${index}`),
          title: String(proj?.title || ''),
          techStack: String(proj?.techStack || ''),
          link: String(proj?.link || ''),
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
    certifications: Array.isArray(source.certifications)
      ? source.certifications.map((c) => String(c))
      : [],
  };
}

function loadInitialResume() {
  try {
    const saved = localStorage.getItem(RESUME_STORAGE_KEY);
    if (!saved) return cloneData(SAMPLE_RESUME);
    const parsed = JSON.parse(saved);
    if (parsed && typeof parsed === 'object' && parsed.personal) {
      return normalizeResume(parsed);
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

  const handleAddProject = () => {
    setResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: createUniqueId('proj'),
          title: '',
          techStack: '',
          link: '',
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

  const handleUpdateCertifications = (certsArray) => {
    setResume((prev) => ({
      ...prev,
      certifications: Array.isArray(certsArray) ? certsArray : [],
    }));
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
        onReset={handleReset}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onPrintPdf={handlePrintPdf}
      />

      <main className="workspace-grid">
        <EditorSidebar
          resume={resume}
          onUpdatePersonal={handleUpdatePersonal}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}
          onAddProject={handleAddProject}
          onUpdateProject={handleUpdateProject}
          onRemoveProject={handleRemoveProject}
          onAddEducation={handleAddEducation}
          onUpdateEducation={handleUpdateEducation}
          onRemoveEducation={handleRemoveEducation}
          onUpdateCertifications={handleUpdateCertifications}
        />

        <ResumePreview resume={resume} template={template} accent={accent} />

        <AtsAnalyzer
          analysis={analysis}
          jobDescription={jobDescription}
          onJdChange={setJobDescription}
          sampleJds={SAMPLE_JDS}
          onAddMissingSkill={handleAddSkill}
        />
      </main>
    </div>
  );
}
