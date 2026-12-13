<div align="center">

# 💧 PrepTrack Pro — Developer Study & Goal Tracker

**Crystal Flow Liquid-Glass Study Workspace • HTML5, CSS3 & Vanilla JavaScript**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-PrepTrack%20Pro-0284C7?style=for-the-badge&logo=vercel&logoColor=white)](https://preptrack-developerstudy-and-goal-t.vercel.app/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

*A responsive, zero-dependency developer study and goal tracking dashboard designed with a **Crystal Flow Liquid-Glass** UI—combining full CRUD with inline modal editing, a live Category Hours breakdown chart, an integrated Focus Timer, Dual Table/Card views, JSON export/import, and private `localStorage` persistence.*

[🌐 Live Website](https://preptrack-developerstudy-and-goal-t.vercel.app/) •
[🚀 Open Local](./index.html) •
[⚡ JavaScript Logic](./app.js) •
[🎨 Stylesheet](./styles.css) •
[⬅️ Back to Day 04](../README.md)

</div>

---

## 🌐 Live Deployment

- **Live App (Vercel):** [https://preptrack-developerstudy-and-goal-t.vercel.app/](https://preptrack-developerstudy-and-goal-t.vercel.app/)

---

## 📖 Overview & Core Purpose

**PrepTrack Pro** helps students and full-stack developers organize daily learning across **DSA**, **Java & Backend**, **Frontend**, **SQL & DB**, and **AI & ML**. Rather than relying on static notes or spreadsheets, it provides an interactive client-side workspace that persists every record directly in the visitor's browser.

### Who It Helps
- **Interview & Full-Stack Learners:** Log topics, difficulty (`Easy`, `Medium`, `Hard`), hours studied, status (`Planned`, `In Progress`, `Completed`), and concise takeaways.
- **Portfolio & Project Showcases:** Demonstrates clean DOM manipulation, array transformations, client-side validation, file export/import, and responsive glassmorphic UI without frameworks.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| **Full CRUD + Modal Editing** | Create validated records, toggle completion status in one click, edit any field inside an accessible modal dialog (`Esc` / backdrop close), and delete with confirmation. |
| **Live KPI Cards & Weekly Goal** | Real-time counters for Total Topics, Completed Count, Hard Topics Mastered, Completion Rate (%), and an editable **Weekly Hour Goal** (`1–100 hrs`) with animated progress bars. |
| **Hours by Category Chart** | Dynamic horizontal bar breakdown across `DSA`, `Java & Backend`, `Frontend`, `SQL & DB`, and `AI & ML` recalculated on every change. |
| **Integrated Focus Stopwatch** | Built-in `Start / Pause / Resume / Reset` study timer with **Apply to Hours** to populate the log form rounded to the nearest `0.5 hr`. |
| **Search, Multi-Filter & Sort** | Filter simultaneously by keyword (topic or takeaway note), category, and status, and sort by Newest, Hours (`High → Low` / `Low → High`), or Difficulty. |
| **Dual Views (Table & Cards)** | Switch seamlessly between a structured data **Table View** and a responsive **Card Grid View**. |
| **JSON Backup & Clipboard Summary** | Export all records as `preptrack-backup.json` (`Blob`), restore from `.json` (`FileReader`), load sample records, or copy a formatted progress summary for LinkedIn / standups. |
| **Crystal Flow Liquid-Glass UI** | Default **Crystal Aqua Lagoon** translucent theme (with undulating SVG waves, rising bubbles, caustic sheen, and water-drop click ripples) plus a **Deep Ocean Abyss** dark mode toggle (`preptrack_theme_v3`). |

---

## 🔄 Relational Workflow & Data Architecture

Every interaction in **PrepTrack Pro** flows cleanly from user input → validation & state mutation → `localStorage` persistence → reactive re-rendering across KPI cards, the category chart, and dual Table/Card views:

```mermaid
flowchart TD
    Timer["Focus Timer (toggleTimer)"] -->|"applyTimerToForm()"| Form["Log Form (#prepForm)"]
    Form -->|"addRecord()"| Validate["validateRecordInput()"]
    Modal["Edit Modal (#editForm)"] -->|"saveEditedRecord()"| Validate
    RowBtn["Row / Card Actions"] -->|"toggleRecordStatus() / deleteRecord()"| State["In-Memory records Array"]
    Import["Import JSON (handleImportJson)"] -->|"FileReader parse"| State
    Validate -->|"Valid record"| State
    Validate -->|"Invalid / Duplicate"| Err["Inline Error (#formError / #editFormError)"]

    State <-->|"loadRecords() / saveRecords()"| Store[("localStorage: preptrack_study_records_v1")]
    State --> Filter["getFilteredAndSortedRecords()"]
    Filter -->|"renderRecords()"| Views["Table (#recordsBody) & Cards (#cardsViewWrap)"]
    State -->|"calculateStats() -> renderStats()"| KPIs["KPI Cards & Weekly Goal Bar"]
    State -->|"renderCategoryChart()"| Chart["Hours by Category Chart"]
    State -->|"handleExportJson() / handleCopySummary()"| Export["JSON Download / Clipboard Summary"]
```

### Workflow & State Mapping Table

| Workflow | Trigger / Control | JavaScript Handlers | Persistence Key | UI Outputs Updated |
|---|---|---|---|---|
| **Focus Session** | `Start` / `Pause` / `Apply to Hours` | `toggleTimer()`, `resetTimer()`, `applyTimerToForm()` | — | `#timerDisplay`, `#timerStateBadge`, `#hoursInput` |
| **Create Record** | Submit `#prepForm` | `addRecord()`, `validateRecordInput()`, `saveRecords()` | `preptrack_study_records_v1` | Table, Cards, KPIs, Category Chart, Toast |
| **Inline Modal Edit** | Click **Edit** → `#editForm` | `openEditModal()`, `saveEditedRecord()`, `closeEditModal()` | `preptrack_study_records_v1` | Table, Cards, KPIs, Category Chart, Toast |
| **Quick Status / Delete** | Click **Done / Reopen** or **Delete** | `toggleRecordStatus()`, `deleteRecord()` | `preptrack_study_records_v1` | Table, Cards, KPIs, Category Chart, Toast |
| **Search, Filter & Sort** | `#searchInput`, `#filterCategory`, `#filterStatus`, `#sortSelect` | `getFilteredAndSortedRecords()`, `renderRecords()` | — | `#visibleCount`, `#recordsBody`, `#cardsViewWrap` |
| **View & Theme Switch** | `Table` / `Cards`, `#themeToggleBtn`, `#weeklyGoalInput` | `switchView()`, `applyTheme()`, `renderStats()` | `preptrack_theme_v3`, `preptrack_weekly_goal_v1` | Active view, `[data-theme]`, `#goalBarFill` |
| **Backup & Share** | `Export JSON`, `Import JSON`, `Copy Summary` | `handleExportJson()`, `handleImportJson()`, `handleCopySummary()` | `preptrack_study_records_v1` | `.json` download, imported explorer, clipboard |

---

## 🎯 Tech Stack & Engineering Highlights

- **HTML5:** Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), accessible `role="dialog"` edit modal, `aria-live="polite"` status toast, and native form constraints.
- **CSS3:** CSS custom properties for dual themes, `backdrop-filter: blur(22px) saturate(165%)`, CSS Grid & Flexbox layouts, `@keyframes` wave/bubble/ripple animations, `prefers-reduced-motion` accessibility support, and breakpoints at `1024px` and `640px`.
- **Vanilla JavaScript (ES6+):**
  - Array methods: `.filter()`, `.some()`, `.map()`, `.reduce()`, `.sort()`, `.find()`, `.forEach()`
  - XSS-safe DOM rendering via `document.createElement()` and `.textContent`
  - Client-side storage: `localStorage` keys (`preptrack_study_records_v1`, `preptrack_theme_v3`, `preptrack_weekly_goal_v1`)
  - Browser APIs: `setInterval`, `Blob`, `URL.createObjectURL`, `FileReader`, and `navigator.clipboard.writeText`

---

## 📂 Project Structure

```text
mini-project/
├── index.html        # Semantic dashboard layout, KPI cards, timer, explorer & edit modal
├── styles.css        # Crystal Flow Liquid-Glass light/dark themes, animations & breakpoints
├── app.js            # CRUD, modal editing, analytics chart, timer, ripples & localStorage
└── README.md         # Standalone project documentation
```

---

## 🚀 Getting Started

### Run Locally
1. Clone or download the repository and navigate to `Day-04-Core-Java/mini-project/`.
2. Open [index.html](./index.html) directly in any modern browser or launch with **VS Code Live Server**.
3. No `npm install`, build step, or backend server is required.

### Deploy on Vercel
All asset links (`./styles.css`, `./app.js`) are self-contained inside this folder:
1. Import the repository on **Vercel**.
2. Set **Root Directory** to `Day-04-Core-Java/mini-project` and **Framework Preset** to `Other`.
3. Click **Deploy** — each visitor's study logs, goal, and theme preference remain privately stored in their own browser's `localStorage`.

---

## 👩‍💻 Author

**Rutuja Deshmukh** — B.E. (AI & Data Science), MET Bhujbal Knowledge City  
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
