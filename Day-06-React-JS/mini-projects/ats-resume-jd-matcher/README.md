<div align="center">

# 📄 SkillSight — ATS Resume & JD Matcher Studio

**Real-Time ATS Scoring • 3 A4 Templates • Optional Photo • PDF Certificate Attachments**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-SkillSight-22C55E?style=for-the-badge&logo=vercel&logoColor=white)](https://skillsight-ats-resume.vercel.app/)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-A4%20Print%20Ready-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Oxlint](https://img.shields.io/badge/Lint-0%20Errors-10B981?style=for-the-badge)

*An interactive, single-page **React 19** workspace for crafting ATS-friendly developer resumes, scoring them live against any target Job Description, fixing missing keyword gaps in one click, auditing project & experience bullets, attaching verified certificate PDFs, and exporting crisp A4 PDFs directly from the browser.*

[🌐 Live Website](https://skillsight-ats-resume.vercel.app/) •
[🚀 App Entry](./src/App.jsx) •
[🧠 ATS Engine](./src/utils/atsAnalyzer.js) •
[📋 Sample Data](./src/data/sampleResume.js) •
[⚙️ Vite Config](./vite.config.js)

</div>

---

## 🌐 Live Deployment

- **Live Application (Vercel):** [https://skillsight-ats-resume.vercel.app/](https://skillsight-ats-resume.vercel.app/)
- **Architecture:** 100% client-side SPA with `localStorage` persistence (`skillsight_resume_v2`), IndexedDB PDF storage (`skillsight_files_db`), and print-ready A4 styling.

---

## 🖼️ Workspace Preview

![SkillSight Live Workspace](./Outputs/SkillSight%20OP.png)

---

## 📖 Overview & Core Purpose

Students and job seekers frequently wrestle with broken Word/Canva layouts and have no visibility into why their resume gets filtered out by **Applicant Tracking Systems (ATS)**. **SkillSight** solves both problems inside one clean 3-pane React workspace:

1. **Edit on the Left (`EditorSidebar`):** Update profile contact info, optional profile photo toggle, large Professional Summary, domain-grouped Technical Skills, Experience, multi-link Projects, Education, Research/Hackathon Milestones, and Certifications (with PDF upload & in-app preview).
2. **Preview in the Center (`ResumePreview`):** See a full-height expanding **A4 Live Resume Sheet** (`#resume-sheet`) with switchable templates and accent themes—printing cleanly to PDF with full header & optional photo support.
3. **Analyze on the Right (`AtsAnalyzer`):** Paste any target Job Description (or pick a built-in role preset) to see your live **ATS Readiness Score**, **Matched vs. Missing Keywords**, **Experience & Project Bullet Strength Audit**, and **9-Point Completeness Checklist**.

---

## ✨ Key Features

| Feature | What It Does |
|---|---|
| **3 Switchable A4 Templates** | Toggle seamlessly between **`Executive`**, **`Modern`**, and **`Minimal`** layouts on `#resume-sheet`. |
| **Claude Black & Orange Dark UI** | Toggle between crisp Light Studio and a Claude-inspired Obsidian Black & Terracotta Orange Dark UI (`[data-theme="dark"]`) plus 3 A4 paper ink accents (`Emerald`, `Cobalt`, `Slate`). |
| **Optional Profile Photo Mode** | Upload an auto-compressed portrait photo and switch anytime between **`With Profile Photo`** and **`Without Photo (Classic)`**. |
| **Real-Time ATS & JD Match Engine** | Extracts role and technical keywords from any JD (`analyzeAts`), computes overall readiness + keyword match %, and searches across Skills, Experience, Projects, Milestones, and Certifications. |
| **One-Click Missing Skill Injection** | Click any missing keyword chip (e.g., `+ Data Structures`, `+ LangGraph`) in `AtsAnalyzer` to insert it straight into your resume skills and watch the ATS score jump live. |
| **Bullet Impact & 9-Point Audit** | Checks Experience & Project bullets for strong action verbs and measurable metrics while tracking 9 essential resume completeness checks. |
| **6-Tab Full Resume Builder** | `Profile`, `Skills` (tags + categorized groups), `Experience`, `Projects` (multiple links per project), `Education`, and `Milestones` (`Research & Achievements` + `Certifications & PDFs`) auto-saved in `localStorage` (`skillsight_resume_v2`). |
| **PDF Certificates & A4 Export** | Attach real `.pdf` certificates per certification (stored in IndexedDB `skillsight_files_db` with an in-app PDF viewer), backup `.json`, or click **Export PDF** (`window.print()`). |

---

## 🔄 React Component & Data-Flow Architecture

**SkillSight** uses React's **unidirectional data flow** (`App.jsx` owns the state and passes props + event callbacks down to child components):

```mermaid
flowchart LR
    Boot["index.html -> main.jsx"] --> App["App.jsx (Root State + localStorage)"]

    App -->|"atsScore, theme, template, accent, handlers"| Header["HeaderBar.jsx"]
    App -->|"resume + section CRUD callbacks"| Editor["EditorSidebar.jsx"]
    App -->|"resume, template, accent"| Preview["ResumePreview.jsx (#resume-sheet)"]
    App -->|"useMemo: analyzeAts(resume, jobDescription)"| Analyzer["AtsAnalyzer.jsx"]

    Editor -->|"onUpdatePersonal / onAddSkill / Projects / Edu"| App
    Analyzer -->|"onJdChange / onAddMissingSkill"| App
    Header -->|"Load Sample / Reset / Export JSON / Print PDF"| App
```

---

## 🎯 React Concepts & Engineering Highlights

| Concept / Hook | Implementation in SkillSight |
|---|---|
| **`useState` (Immutable State)** | Manages `resume`, `jobDescription`, `theme`, `template`, and `accent` in `src/App.jsx` with deep-cloned sample/empty fallbacks (`structuredClone`). |
| **`useEffect` (Side Effects & Sync)** | Automatically persists `resume` (`skillsight_resume_v1`) and `theme` (`skillsight_theme_v1`) to `localStorage` and updates `data-theme` / `data-accent` attributes on `<html>`. |
| **`useMemo` (Derived State Optimization)** | Caches `analyzeAts(resume, jobDescription)` so ATS scoring and bullet audits recompute only when resume fields or JD text change. |
| **Controlled Inputs & Dynamic Lists** | Renders dynamic skill chips, projects, project bullets, and education entries via `.map()` with stable keys and controlled `value` / `onChange` handlers. |
| **Pure Business Logic Separation** | Keeps sample presets (`src/data/sampleResume.js`) and ATS parsing (`src/utils/atsAnalyzer.js`) decoupled from JSX UI components. |
| **Print & File APIs** | Client-side `.json` export via `Blob`, import via `FileReader` (normalized safely with `normalizeResume`), and `@media print` A4 PDF generation. |

---

## 📂 Folder Structure

```text
ats-resume-jd-matcher/
├── index.html                        # SPA mount container (#root)
├── package.json                      # React 19.3.1, Vite 8.4.0 & oxlint 1.94.0 scripts
├── vite.config.js                    # Configured with base: './' for standalone deployment
├── .gitignore                        # Excludes node_modules, dist & local editor artifacts
├── README.md                         # Project documentation (you are here)
├── Outputs/
│   └── SkillSight OP.png                 # Verified live 3-pane workspace screenshot
└── src/
    ├── main.jsx                      # createRoot mount with StrictMode
    ├── index.css                     # Base resets and typography setup
    ├── App.jsx                       # Root state, localStorage effects, PDF modal & callbacks
    ├── components/
    │   ├── HeaderBar.jsx             # ATS score pill, template/accent pickers, JSON & PDF actions
    │   ├── EditorSidebar.jsx         # 6-tab builder (Profile, Skills, Experience, Projects, Edu, Milestones/Certs)
    │   ├── ResumePreview.jsx         # Live A4 #resume-sheet with photo toggle, 3 templates & 3 accents
    │   └── AtsAnalyzer.jsx           # Preset JDs, keyword match diff, bullet & 9-point audit
    ├── data/
    │   └── sampleResume.js           # AI & Full-Stack resume presets, 3 SAMPLE_JDS & DEFAULT_TEMPLATE
    ├── utils/
    │   ├── atsAnalyzer.js            # analyzeAts(resumeData, jobDescription) scoring engine
    │   └── fileStorage.js            # Client image compression & IndexedDB certificate PDF storage
    └── styles/
        ├── editor.css                # Sticky studio grid, Claude dark UI & light theme tokens
        └── preview.css               # A4 paper formatting & @media print PDF export rules
```

---

## 🚀 Getting Started

### Run Locally
Navigate to `Day-06-React-JS/mini-projects/ats-resume-jd-matcher/`:

```powershell
npm install
npm run dev
```

### Build, Preview & Lint
```powershell
npm run lint
npm run build
npm run preview
```

### Deploy on Vercel
`vite.config.js` is configured with `base: './'` for clean monorepo subfolder hosting:
1. Push the repository to GitHub and import it into **Vercel**.
2. Set **Root Directory** to `Day-06-React-JS/mini-projects/ats-resume-jd-matcher`.
3. Keep the default Vite settings (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy** — runs 100% client-side with zero backend required.

---

## 👩‍💻 Author

**Rutuja Deshmukh** — B.E. (AI & Data Science), MET Bhujbal Knowledge City  
[![Live Site](https://img.shields.io/badge/Live%20Site-SkillSight-22C55E?style=flat-square&logo=vercel&logoColor=white)](https://skillsight-ats-resume.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
