<div align="center">

# ⚡ GitPulse — GitHub Developer API Comparator

**Day 06 Mini-Project • React 19 + Vite 8 + GitHub REST API + Offline Demo Snapshots**

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GitHub API](https://img.shields.io/badge/GitHub-REST%20API%20v3-22D3EE?style=for-the-badge&logo=github&logoColor=black)
![Oxlint](https://img.shields.io/badge/Lint-0%20Errors-10B981?style=for-the-badge)

*A developer telemetry comparator built with **React 19** that benchmarks any two GitHub profiles head-to-head—fetching live REST API profiles and repositories concurrently, computing normalized Impact Scores, visualizing language distributions, and seamlessly falling back to built-in offline snapshots if GitHub rate limits are reached.*

[🚀 App Entry](./src/App.jsx) •
[🌐 GitHub API Service](./src/services/githubApi.js) •
[🧪 Demo Snapshots](./src/data/demoProfiles.js) •
[⚙️ Vite Config](./vite.config.js)

</div>

---

## 📖 Overview & Core Purpose

**GitPulse** turns raw GitHub REST API telemetry into an interactive side-by-side developer comparison dashboard:

1. **Dual-Profile Telemetry (`SearchCompareBar` & `ProfileCompareCard`):** Enter any two GitHub usernames (or click a curated preset matchup like `gaearon vs tj`, `sindresorhus vs antirez`, or `RutujaDeshmukh29 vs torvalds`), swap slots in one click, and inspect head-to-head winner highlights across Impact Score, Followers, Total Stars, Public Repos, Total Forks, and Top Repository—or jump straight into a candidate's **Recruiter Brief →**.
2. **Recruiter Candidate Audit (`RecruiterAuditPanel`):** Switch to **Recruiter Candidate Audit** mode to inspect candidate commit & push telemetry, 90-day active repo count, original-vs-fork ratio, synthesized executive hiring summary, project archetypes built, languages learned, and quick-audit repositories.
3. **Repository Deep-Dive Inspector (`RepoDeepDiveModal`):** Click any repository card in `RepoExplorer` or `RecruiterAuditPanel` to inspect the project's idea & problem solved, workflow & architecture steps, byte-weighted language stack bar, recent commits, and parsed README brief.
4. **Visual Benchmarks (`LanguageChart`):** Compare normalized head-to-head metric bars alongside side-by-side programming language breakdowns computed directly from fetched repositories.
5. **Interactive Repository Explorer (`RepoExplorer`):** Filter combined repositories by developer tab (`All`, `Dev A`, `Dev B`), search by name/description/topic, filter by language, and sort by stars, forks, or recency.
6. **Resilient Rate-Limit Fallback (`Offline Demo Snapshots`):** Toggle Demo Snapshot mode anytime—or accept the one-click fallback banner automatically surfaced when GitHub's unauthenticated API returns HTTP `403`/`429`.

---

## ✨ Key Features

| Feature | What It Does |
|---|---|
| **Concurrent GitHub API Fetching** | Fetches both developers' profiles and up to 100 recently updated repositories in parallel with `Promise.all` and `AbortController` cancellation. |
| **Developer Impact Score (0–100)** | Computes weighted telemetry metrics (`totalStars`, `totalForks`, `originalCount`, `forkedCount`, `topLanguages`, `topRepo`, and normalized `score`). |
| **Winner Metric Highlights** | Automatically highlights metrics where Developer A or B leads their opponent with cyan/emerald telemetry glow. |
| **Language & Metric Visualizers** | Displays proportional head-to-head comparison bars and top programming language distributions with color indicators. |
| **Filterable Repository Explorer** | Combines both developers' repositories with live search, owner tabs, language dropdown, and `stars` / `forks` / `updated` sorting. |
| **Recruiter Candidate Audit** | Dedicated recruiter context view (`RecruiterAuditPanel`) showing recent commits, push events, 90-day active repos, project archetypes, stack breakdown, and an executive hiring summary. |
| **Repository Deep-Dive Inspector** | Clickable repository cards open `RepoDeepDiveModal` with parsed README project idea, workflow steps, multi-language byte stack, recent commits, and offline demo fallback. |
| **Rate-Limit & Offline Demo Mode** | Detects `403` / `429` rate limits (`err.isRateLimit`), offers a 1-click **Switch to Offline Demo Snapshots** banner, and falls back smoothly to `getDemoBundle` / `getDemoRepoDeepDive`. |
| **Bookmarks & Theme Persistence** | Saves favorite developer handles (`gitpulse_bookmarks_v1`) and Dark/Light theme (`gitpulse_theme_v1`) in `localStorage`. |

---

## 🔄 React Async & Data-Flow Architecture

```mermaid
flowchart LR
    Mount["App.jsx (useEffect + AbortController)"] --> CheckMode{"demoMode === true?"}
    CheckMode -->|"Yes"| Demo["getDemoBundle(username)"]
    CheckMode -->|"No"| Api["fetchDeveloperBundle(username, signal)"]

    Api -->|"HTTP 200 (profile + repos + events)"| Stats["computeDeveloperStats & buildActivitySummary"]
    Api -->|"HTTP 403 / 429 (isRateLimit)"| Fallback["Auto-fallback to getDemoBundle + Rate-Limit Banner"]
    Api -->|"HTTP 404 / Network Error"| ErrorBanner["Actionable Error + 1-Click Demo Banner"]

    Demo --> State["bundleA & bundleB State"]
    Stats --> State
    Fallback --> State

    State --> Mode{"workspaceMode"}
    Mode -->|"compare"| Cards["ProfileCompareCard (A & B) + LanguageChart"]
    Mode -->|"recruiter"| Audit["RecruiterAuditPanel (Dev A / Dev B)"]
    Cards --> Repos["RepoExplorer"]
    Audit --> Repos

    Repos -->|"onSelectRepo(repo)"| DeepDive{"Demo or Live?"}
    DeepDive -->|"Demo / Fallback"| DemoDive["getDemoRepoDeepDive"]
    DeepDive -->|"Live API"| LiveDive["fetchRepoDeepDive (README + Commits + Languages)"]
    DemoDive --> Modal["RepoDeepDiveModal"]
    LiveDive --> Modal
```

---

## 🎯 React Async Concepts & Engineering Highlights

| Concept / Pattern | Implementation in GitPulse |
|---|---|
| **`useEffect` + `AbortController`** | Cancels in-flight `fetch()` requests during React StrictMode double-mounts, rapid username swaps, or component unmount to prevent race conditions and stale state updates. |
| **`useCallback` Stable Fetcher** | Memoizes `runComparison(usernameA, usernameB, forceDemo)` so initial mount, form submission, preset pills, and bookmark clicks share one clean async pipeline. |
| **Graceful Error & Rate-Limit Recovery** | Distinguishes `AbortError` (ignored cleanly), HTTP `404` (clear message), and HTTP `403`/`429` (`isRateLimit` auto-fallback + manual override toggle). |
| **`useMemo` Derived Filtering & Sorting** | Filters, searches, groups languages, and sorts up to 200 combined repositories in `RepoExplorer` without mutating source arrays. |
| **Synchronized `localStorage` & DOM Theme** | Persists bookmarks (`gitpulse_bookmarks_v1`) and theme (`gitpulse_theme_v1`), syncing `data-theme` on `document.documentElement`. |
| **CSS Telemetry Design System** | Built with CSS custom properties for Deep Void Obsidian (`#05070b`) dark mode, Alabaster (`[data-theme="light"]`) mode, glassmorphism, skeleton shimmers, and responsive `1024px` / `640px` breakpoints. |

---

## 📂 Folder Structure

```text
gitpulse-api-comparator/
├── api/
│   └── github.js                     # Vercel Serverless Proxy (5,000 req/hr + 10-min CDN cache)
├── index.html                        # SPA entry with #root & dark theme attribute
├── package.json                      # React 19.3.1, Vite 8.4.0 & oxlint 1.94.0 scripts
├── vite.config.js                    # Configured with base: './' for standalone deployment
├── .gitignore                        # Excludes node_modules, dist & local artifacts
├── README.md                         # Project documentation (you are here)
├── Outputs/
│   └── compare-RutujaDeshmukh29-vs-Kaveri-Ahire.png
└── src/
    ├── main.jsx                      # React 19 createRoot mount with StrictMode
    ├── index.css                     # Base box-sizing, typography & root resets
    ├── App.jsx                       # Async comparison controller, AbortController, lazy events & theme
    ├── components/
    │   ├── SearchCompareBar.jsx      # Dual username search, Refresh, API Token drawer, swap & theme toggles
    │   ├── BookmarkBar.jsx           # Saved developer chips for 1-click loading
    │   ├── ProfileCompareCard.jsx    # Developer telemetry card, skeleton state & winner highlights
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

### Run Locally
Navigate to `Day-06-React-JS/mini-projects/gitpulse-api-comparator/`:

```powershell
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
`vite.config.js` is configured with `base: './'` and `api/github.js` runs as a Vercel Serverless Proxy so **every visitor gets `5,000 req/hr`** without exposing your token in the frontend:

1. Push the repository to GitHub and import it into **Vercel**.
2. Set **Root Directory** to `Day-06-React-JS/mini-projects/gitpulse-api-comparator`.
3. Keep the default Vite settings (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Add your server-side GitHub Token (recommended so visitors never hit the 60/hr limit):
   - In GitHub: **Settings → Developer settings → Personal access tokens → Fine-grained tokens** → create a token with **Public Repositories (read-only)** access (zero write permissions needed).
   - In Vercel: **Project → Settings → Environment Variables** → add Key **`GITHUB_TOKEN`**, paste your token as the Value, select **Production / Preview**, and click **Save**.
5. Click **Deploy** (or **Redeploy** after adding the environment variable). All `/api/github` responses are cached at the Vercel Edge CDN for **10 minutes** (`s-maxage=600`), plus each visitor's browser caches profiles & repo deep-dives in `localStorage` for **30 minutes**.

---

## 👩‍💻 Author

**Rutuja Deshmukh** — B.E. (AI & Data Science), MET Bhujbal Knowledge City  
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
