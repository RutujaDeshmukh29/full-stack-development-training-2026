<div align="center">

# ⚛️ Day 06 — React JS (Modern Frontend Development)

**Full Stack Development Training 2026 • 14 December 2026**

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

*From component-based architecture, Vite project structure, the 5-step execution flow, JSX/Babel, Fragments, Props, Hooks, and React Router to three live deployed React applications.*

[⬅️ Back to Training Home](../README.md) •
[📝 Study Notes](./notes.md) •
[🖤 CLOSH® Live](https://closh-streetwear-store.vercel.app/) •
[💻 CLOSH® Source](./my-react-app) •
[📄 SkillSight Live](https://skillsight-ats-resume.vercel.app/) •
[⚡ GitPulse Live](https://gitpulse-api-comparator.vercel.app/)

</div>

---

## 📖 Overview

Day 06 introduced **React.js (`19.3.1`)** with **Vite (`8.4.0`)** for modern, component-driven frontend development. Starting from how Vite scaffolds a React workspace and executes an app in a 5-step boot flow, the session covered functional vs. class components, JSX compilation via Babel, curly-brace JavaScript expressions, React Fragments, professional feature-based folder organization, `props`, and React Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`).

By building on the classroom storefront (`my-react-app/`, upgraded into the **CLOSH® Nocturn Edition** with `react-router-dom`, INR pricing, and PDF invoicing) alongside **two dedicated React mini-projects**, Day 06 spans **three live applications** deployed on Vercel.

---

## 📂 Folder Structure

```text
Day-06-React-JS/
├── README.md                                  ← You are here (Day 06 overview, flow & live links)
├── notes.md                                   ← Detailed React JS session notes (9 core topics)
├── my-react-app/                              ← CLOSH® Nocturn Streetwear Store (Multi-Page React + INR + PDF Invoice)
│   ├── index.html                             ← HTML entry container (<div id="root"> + Barlow Condensed, IBM Plex Mono, Manrope)
│   ├── package.json                           ← React 19.3.1, React Router 7.18.7, jsPDF, Vite 8.4.0 & Oxlint
│   ├── vercel.json                            ← Vercel SPA deep-link rewrite rules
│   ├── README.md                              ← Complete CLOSH® architecture, routes, control/data flow & Vercel link
│   └── src/
│       ├── asset/                             ← 8 studio apparel photographs (product1.jpg – product8.jpg)
│       ├── component/                         ← navbar, bagDrawer, lookbookModal, breadcrumbs, filters, toolbar, card, footer
│       ├── data/products.js                   ← 8 INR (₹) products, categories, sizes, swatches, brackets & formatINR()
│       ├── pages/                             ← landing, home (/shop), productDetail, cart, about & help
│       ├── utils/generateInvoicePdf.js        ← Nocturn dark A4 PDF invoice renderer & downloader (jsPDF)
│       ├── css/                               ← navbar.css, home.css & pages.css stylesheets
│       ├── App.jsx                            ← BrowserRouter, global state, localStorage persistence & prop wiring
│       ├── App.css                            ← App shell, giant CLOSH footer watermark & bag drawer styles
│       ├── index.css                          ← Nocturn CSS variables (--jet, --panel, --red, --line)
│       └── main.jsx                           ← React 19 createRoot mount
└── mini-projects/                             ← Day 06 Portfolio Mini-Projects
    ├── ats-resume-jd-matcher/                 ← Project 1: SkillSight — ATS Resume & JD Matcher Studio
    │   ├── README.md                          ← Project documentation + Live Vercel link
    │   ├── Outputs/SkillSight OP.png          ← Workspace preview screenshot
    │   └── src/                               ← App, EditorSidebar, ResumePreview, AtsAnalyzer, fileStorage
    └── gitpulse-api-comparator/               ← Project 2: GitPulse — GitHub Developer API Comparator
        ├── README.md                          ← Project documentation + Live Vercel link
        ├── api/github.js                      ← Vercel Serverless Proxy (5,000 req/hr + CDN cache)
        ├── Outputs/                           ← Side-by-side comparison screenshot
        └── src/                               ← App, ProfileCompareCard, RecruiterAuditPanel, RepoDeepDiveModal
```

---

## ⚙️ React Application Execution Flow (0 → 5 Steps)

Every Vite + React application boots and updates the screen through this 5-step pipeline:

```mermaid
flowchart LR
    S0["0. Browser loads<br/>index.html"] --> S1["1. Finds mount node<br/>&lt;div id='root'&gt;"]
    S1 --> S2["2. Loads entry script<br/>src/main.jsx"]
    S2 --> S3["3. createRoot(root)<br/>.render(&lt;App /&gt;)"]
    S3 --> S4["4. JSX compiled to JS<br/>Builds Virtual DOM tree"]
    S4 --> S5["5. React commits diff<br/>to real Browser DOM"]
```

---

## 💻 Session Practical — CLOSH® Storefront (`my-react-app/`)

- **🌐 Live Demo (Vercel):** [https://closh-streetwear-store.vercel.app/](https://closh-streetwear-store.vercel.app/)
- **📖 Full Project Docs:** [my-react-app/README.md](./my-react-app/README.md)
- **What It Does:** Started as the classroom component exercise and evolved into a multi-page **Nocturn-styled streetwear e-commerce storefront** (`/` Landing collage & countdown, `/shop` multi-filter catalog, `/product/:id` garment details, `/cart` checkout & invoice preview, `/about`, `/help`) powered by **Indian Rupee (`₹`)** pricing, `localStorage` persistence, and a client-side **A4 PDF Invoice Generator** ([`generateInvoicePdf.js`](./my-react-app/src/utils/generateInvoicePdf.js)).
- **Core React Concepts Used:** **Props** (unidirectional data & callback props from `App.jsx` → `Navbar`, `BagDrawer`, `Landing`, `Home`, `Filters`, `Toolbar`, `Card`, `Cart`), **Hooks** (`useState`, `useEffect`, `useSearchParams`, `useParams`), **React Router DOM v7** (`BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`), and modular component architecture.

---

## 🚀 Portfolio Mini-Projects (`mini-projects/`)

### 1. SkillSight — ATS Resume & JD Matcher Studio — [ats-resume-jd-matcher/README.md](./mini-projects/ats-resume-jd-matcher/README.md)
- **🌐 Live Demo (Vercel):** [https://skillsight-ats-resume.vercel.app/](https://skillsight-ats-resume.vercel.app/)
- **What It Does:** Interactive 3-pane React resume studio featuring a **6-tab builder** (`Profile` with optional portrait photo & enlarged summary, domain-grouped `Skills`, `Experience`, multi-link `Projects`, `Education`, and `Milestones` + `Certifications` with IndexedDB `.pdf` uploads), live **A4 Preview** (`Executive`, `Modern`, `Minimal` + print-ready PDF export), a **Claude-inspired Black & Orange Dark UI**, and real-time **ATS Readiness & JD Keyword Matching** (`useMemo`).

### 2. GitPulse — GitHub Developer API Comparator & Recruiter Audit — [gitpulse-api-comparator/README.md](./mini-projects/gitpulse-api-comparator/README.md)
- **🌐 Live Demo (Vercel):** [https://gitpulse-api-comparator.vercel.app/](https://gitpulse-api-comparator.vercel.app/)
- **What It Does:** Benchmarks any solo GitHub profile or compares two developers head-to-head using concurrent REST API calls (`Promise.all` + `AbortController`), normalized Developer Impact Scores, **Recruiter Candidate Audit** telemetry, a **Repository Deep-Dive Modal** (README, implementation workflow, byte-weighted stack & recent commits), 30-min client `localStorage` caching, and a Vercel Serverless Proxy ([`api/github.js`](./mini-projects/gitpulse-api-comparator/api/github.js)) with Edge CDN caching (`5,000 req/hr`).

---

## ⚡ How to Run Any Day 06 App Locally

```powershell
# Example: run SkillSight locally
cd "Day-06-React-JS/mini-projects/ats-resume-jd-matcher"
npm install
npm run dev
```

*(Same steps apply to `my-react-app/` and `mini-projects/gitpulse-api-comparator/`.)*

---

## 🔗 Important Links & Resources

| Resource | Purpose | Link |
|---|---|---|
| **CLOSH® Streetwear Live (Vercel)** | Deployed Day 06 Storefront (React Router + INR + PDF Invoice) | [https://closh-streetwear-store.vercel.app/](https://closh-streetwear-store.vercel.app/) |
| **SkillSight Live (Vercel)** | Deployed Day 06 Project 1 (ATS Resume Studio) | [https://skillsight-ats-resume.vercel.app/](https://skillsight-ats-resume.vercel.app/) |
| **GitPulse Live (Vercel)** | Deployed Day 06 Project 2 (GitHub API Comparator) | [https://gitpulse-api-comparator.vercel.app/](https://gitpulse-api-comparator.vercel.app/) |
| **React Official Documentation** | Modern React (`react.dev`) interactive guide | [https://react.dev/learn](https://react.dev/learn) |
| **Writing Markup with JSX** | JSX syntax, rules & curly braces `{}` | [https://react.dev/learn/writing-markup-with-jsx](https://react.dev/learn/writing-markup-with-jsx) |
| **Passing Props to a Component** | Reusable component communication with props | [https://react.dev/learn/passing-props-to-a-component](https://react.dev/learn/passing-props-to-a-component) |
| **Built-in React Hooks Reference** | `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef` | [https://react.dev/reference/react/hooks](https://react.dev/reference/react/hooks) |
| **Vite Getting Started Guide** | Modern frontend build tool & project scaffolding | [https://vite.dev/guide/](https://vite.dev/guide/) |
| **Babel — What is JSX?** | Interactive JSX → `React.createElement` compiler | [https://babeljs.io/repl](https://babeljs.io/repl) |

---

## ✅ Day 06 Checklist

- [x] Understood React component-based architecture, Virtual DOM, and key advantages
- [x] Explored complete Vite + React file & folder structure (`index.html`, `main.jsx`, `App.jsx`, `src/`)
- [x] Traced the 0 → 5 step React application execution flow
- [x] Built modular Function Components (`Header`, `Footer`) with `JSX`, curly braces `{}` & `useState` in [`my-react-app/`](./my-react-app)
- [x] Practiced React Fragments (`<>...</>`), professional folder organization, Props, and Hooks
- [x] Built and deployed **CLOSH®** ([live](https://closh-streetwear-store.vercel.app/)), **SkillSight** ([live](https://skillsight-ats-resume.vercel.app/)), and **GitPulse** ([live](https://gitpulse-api-comparator.vercel.app/)) on Vercel
- [x] Documented Day 06 overview (`README.md`) and complete study notes (`notes.md`)

---

<div align="center">

⬅️ [Day 05 — SQL & Databases](../Day-05-SQL/README.md) • [Repository Home](../README.md) • 📝 [Day 06 Notes](./notes.md) • ➡️ Next: Day 07 — React Advance

</div>
