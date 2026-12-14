<div align="center">

# ⚡ GitPulse — GitHub Developer API Comparator & Recruiter Audit

**Real-Time GitHub Profile Benchmarking • Recruiter Candidate Audit • Repository Deep-Dive Inspector**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitPulse-22C55E?style=for-the-badge&logo=vercel&logoColor=white)](https://gitpulse-api-comparator.vercel.app/)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GitHub API](https://img.shields.io/badge/GitHub-REST%20API%20v3-22D3EE?style=for-the-badge&logo=github&logoColor=black)
![Vercel Proxy](https://img.shields.io/badge/Serverless-Vercel%20Proxy-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Oxlint](https://img.shields.io/badge/Lint-0%20Errors-10B981?style=for-the-badge)

*A developer telemetry and technical hiring intelligence app built with **React 19** and **Vite 8** that benchmarks any single GitHub profile or compares two developers side by side—computing normalized Impact Scores, auditing recent commit/push activity, generating Recruiter Briefs, and explaining individual repositories via live README, language-byte, and commit history parsing.*

[🌐 Live Website](https://gitpulse-api-comparator.vercel.app/) •
[🚀 App Entry](./src/App.jsx) •
[🛡️ Serverless Proxy](./api/github.js) •
[🔌 GitHub API Service](./src/services/githubApi.js) •
[⚙️ Vite Config](./vite.config.js)

</div>

---

## 🌐 Live Deployment

- **Live Application (Vercel):** [https://gitpulse-api-comparator.vercel.app/](https://gitpulse-api-comparator.vercel.app/)
- **Backend Rate-Limit Shield:** Powered by a zero-exposure Vercel Serverless Proxy ([`/api/github`](./api/github.js)) with Edge CDN caching (`s-maxage=600`) and 30-minute client `localStorage` caching.

---

## 🖼️ Workspace Preview

![GitPulse Live Side-by-Side Comparison Preview](./Outputs/compare-RutujaDeshmukh29-vs-Kaveri-Ahire.png)

---

## 📖 Overview & Problem Solved

Evaluating a developer's GitHub profile manually—or comparing two candidates during technical screening—requires opening dozens of tabs across repositories, languages, stars, and commit logs. **GitPulse** streamlines this workflow into one fast, glassmorphic telemetry workspace:

1. **Clean On-Demand Search (`SearchCompareBar`):** Opens with clean empty inputs; enter **one** username for a solo developer audit or **two** usernames for a head-to-head comparison, plus 1-click **Swap** and **Refresh** actions.
2. **Side-by-Side Telemetry (`ProfileCompareCard` & `LanguageChart`):** Compares normalized **Developer Impact Score (0–100)**, Followers, Total Stars, Public Repositories, Total Forks, Original vs. Forked ratio, Top Repository, and multi-language byte distribution.
3. **Recruiter Candidate Audit (`RecruiterAuditPanel`):** Switch to **Recruiter Audit** mode (or click **Recruiter Brief →** on any card) to review recent commit & push telemetry, 90-day active repo count, synthesized executive hiring summary, project archetypes built, and languages mastered.
4. **Repository Deep-Dive Inspector (`RepoDeepDiveModal`):** Click any repository card to inspect its project idea & problem solved, workflow & implementation overview, exact byte-weighted language stack bar, recent commit history, and parsed README summary.
5. **Resilient Rate-Limit Architecture (`api/github.js` + `githubApi.js`):** Routes live production API calls through Vercel's server-side proxy (`5,000 req/hr` with server `GITHUB_TOKEN`), caches responses at the Edge CDN (`10 min`) and in browser `localStorage` (`30 min`), supports an optional local user PAT drawer, and includes **Offline Demo Snapshots** when working offline.

---

## ✨ Key Features

| Feature | What It Does |
|---|---|
| **Solo & Dual-Profile Comparison** | Supports inspecting a single GitHub user or benchmarking two candidates concurrently using `Promise.all` and `AbortController`. |
| **Developer Impact Score (0–100)** | Computes weighted telemetry metrics (`totalStars`, `totalForks`, `originalCount`, `forkedCount`, `topLanguages`, `topRepo`, and normalized `score`). |
| **Recruiter Candidate Audit** | Analyzes public events, recent commits, push velocity, 90-day active repositories, project archetypes, and an executive hiring summary per candidate. |
| **Repository Deep-Dive Modal** | Clickable repository cards open `RepoDeepDiveModal` with parsed README highlights, implementation workflow breakdown, language percentages, and latest commits. |
| **Filterable Repository Explorer** | Combines fetched repositories with owner tabs (`All`, `Dev A`, `Dev B`), live keyword search, language dropdown, and `stars` / `forks` / `updated` sorting. |
| **Vercel Serverless Proxy + Edge Cache** | [`api/github.js`](./api/github.js) injects `process.env.GITHUB_TOKEN` securely on the server, whitelists read-only GitHub API paths, and caches HTTP `200` responses at Vercel's CDN. |
| **Client TTL Cache & Demo Mode** | Persists fetched developer telemetry in `localStorage` for 30 minutes (`Bypass cache` via **Refresh**), with 1-click fallback to Offline Demo Snapshots on rate limits. |
| **Jet Black, Cerulean & Neon Rose UI** | Cursor-reactive spotlight theme with Dark (`#05070b`) and Light (`[data-theme="light"]`) modes, `prefers-reduced-motion` support, and saved bookmarks. |

---

## 🔄 System & Async Data-Flow Architecture

```mermaid
flowchart LR
    UI["App.jsx (useEffect + AbortController)"] --> CheckDemo{"demoMode === true?"}
    CheckDemo -->|"Yes"| Demo["getDemoBundle(username)"]
    CheckDemo -->|"No"| Cache{"Client 30m TTL Cache Hit?"}

    Cache -->|"Yes"| State["bundleA & bundleB State"]
    Cache -->|"No"| Proxy["Vercel Proxy (/api/github) -> Fallback Direct API"]

    Proxy -->|"HTTP 200 (CDN 10m Cache)"| Stats["computeDeveloperStats & buildActivitySummary"]
    Proxy -->|"HTTP 403 / 429 (isRateLimit)"| Fallback["Rate-Limit Notice + 1-Click Offline Demo Snapshots"]
    Proxy -->|"HTTP 404 / Network Error"| ErrorBanner["Actionable Error Banner"]

    Demo --> State
    Stats --> State

    State --> Mode{"workspaceMode"}
    Mode -->|"compare"| Cards["ProfileCompareCard (A & B) + LanguageChart"]
    Mode -->|"recruiter"| Audit["RecruiterAuditPanel (Dev A / Dev B)"]
    Cards --> Repos["RepoExplorer"]
    Audit --> Repos

    Repos -->|"onSelectRepo(repo)"| DeepDive{"Demo or Live?"}
    DeepDive -->|"Demo"| DemoDive["getDemoRepoDeepDive"]
    DeepDive -->|"Live API"| LiveDive["fetchRepoDeepDive (README + Commits + Languages)"]
    DemoDive --> Modal["RepoDeepDiveModal"]
    LiveDive --> Modal
```

---

## 🛠️ Tech Stack & Engineering Highlights

| Layer | Technology / Pattern | Implementation Details |
|---|---|---|
| **Frontend Framework** | React `19.3.1` + Vite `8.4.0` | Component-driven UI with `useEffect`, `useCallback`, `useMemo`, and `StrictMode`. |
| **Async Concurrency** | `Promise.all` + `AbortController` | Cancels stale fetches during rapid searches/swaps so only the latest comparison commits to state. |
| **Serverless Proxy** | Vercel Node Function ([`api/github.js`](./api/github.js)) | Path-whitelisted read-only proxy injecting `GITHUB_TOKEN` server-side + `Cache-Control: s-maxage=600`. |
| **Browser Persistence** | `localStorage` | Stores developer bookmarks (`gitpulse_bookmarks_v1`), Dark/Light theme (`gitpulse_theme_v1`), optional user PAT, and 30-min API cache. |
| **Styling & Motion** | Pure CSS3 (`gitpulse.css`) | Custom properties, glassmorphism cards, skeleton loading states, cursor-tracking radial spotlight, and `1024px` / `640px` breakpoints. |
| **Code Quality** | Oxlint `1.94.0` | Enforces clean React & JS rules across all source modules (`0 warnings, 0 errors`). |

---

## 📂 Project Structure

```text
gitpulse-api-comparator/
├── api/
│   └── github.js                     # Vercel Serverless Proxy (5,000 req/hr + 10-min CDN cache)
├── index.html                        # SPA entry with #root & theme initialization
├── package.json                      # React 19.3.1, Vite 8.4.0 & oxlint 1.94.0 scripts
├── vite.config.js                    # Vite build config (base: './')
├── .env.example                      # Template for local GITHUB_TOKEN environment variable
├── .gitignore                        # Excludes node_modules, dist & .env files
├── README.md                         # Project documentation
├── Outputs/
│   └── compare-RutujaDeshmukh29-vs-Kaveri-Ahire.png
└── src/
    ├── main.jsx                      # React 19 createRoot mount with StrictMode
    ├── index.css                     # Base box-sizing, typography & root resets
    ├── App.jsx                       # Async comparison controller, AbortController, audit & modal state
    ├── components/
    │   ├── SearchCompareBar.jsx      # Dual username inputs, Refresh, API Token drawer, swap & theme toggles
    │   ├── BookmarkBar.jsx           # Saved developer chips for 1-click profile loading
    │   ├── ProfileCompareCard.jsx    # Developer telemetry card, skeleton loader & winner highlights
    │   ├── LanguageChart.jsx         # Head-to-head metric bars & language distribution charts
    │   ├── RepoExplorer.jsx          # Searchable, filterable, sortable repository explorer
    │   ├── RecruiterAuditPanel.jsx   # Candidate activity telemetry, archetypes & executive brief
    │   └── RepoDeepDiveModal.jsx     # Repository workflow, README brief, stack & commits modal
    ├── data/
    │   └── demoProfiles.js           # Offline Demo Snapshots & curated repo deep-dives
    ├── services/
    │   └── githubApi.js              # Proxy-first fetch, 30-min localStorage TTL cache, Search fallback & stats
    └── styles/
        └── gitpulse.css              # Jet Black, Cerulean Blue & Neon Rose reactive telemetry UI
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `18+` and **npm**

### Run Locally
```powershell
cd "Day-06-React-JS/mini-projects/gitpulse-api-comparator"
npm install
npm run dev
```

### Lint, Build & Preview
```powershell
npm run lint
npm run build
npm run preview
```

### Deploy on Vercel (with `5,000 req/hr` + Edge CDN Caching)
[`api/github.js`](./api/github.js) runs automatically on Vercel so **every visitor gets `5,000 req/hr`** without exposing your token in client-side code:

1. Import the repository into **Vercel**.
2. Set **Root Directory** to `Day-06-React-JS/mini-projects/gitpulse-api-comparator`.
3. Keep the default Vite preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Add your server-side token under **Project → Settings → Environment Variables**:
   - **Key:** `GITHUB_TOKEN`
   - **Value:** A GitHub Fine-Grained Personal Access Token with **Public Repositories (read-only)** scope
   - **Environments:** Production & Preview
5. Click **Deploy** (or **Redeploy** after saving the environment variable).

---

## 👩‍💻 Author

**Rutuja Deshmukh** — B.E. (AI & Data Science), MET Bhujbal Knowledge City  
[![Live Site](https://img.shields.io/badge/Live%20Site-GitPulse-22C55E?style=flat-square&logo=vercel&logoColor=white)](https://gitpulse-api-comparator.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
