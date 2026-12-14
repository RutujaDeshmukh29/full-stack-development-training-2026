# 📝 Day 06 Notes — React JS (Modern Frontend Development)

> **Date:** 14 December 2026  
> **Program:** Full Stack Development Training 2026 (MET Bhujbal Knowledge City — Dept. of AI & DS)  
> **Topic:** React.js Introduction, Folder Structure, 5-Step Execution Flow, Component Types, Basic Syntax, JSX & Babel, Fragments, Professional Organization, Props & Hooks

---

## 📑 Table of Contents

1. [React.js Introduction, Component-Based Architecture & Advantages](#1-reactjs-introduction-component-based-architecture--advantages)
2. [React Folder Structure (Complete File & Folder Breakdown)](#2-react-folder-structure-complete-file--folder-breakdown)
3. [React Application Execution Flow (0 → 5 Step Process)](#3-react-application-execution-flow-0--5-step-process)
4. [React Component Types — Class vs. Function Components](#4-react-component-types--class-vs-function-components)
5. [React Basic Syntax — Components & Reusable UI](#5-react-basic-syntax--components--reusable-ui)
6. [What is JSX — Babel Compilation & Curly Braces `{}`](#6-what-is-jsx--babel-compilation--curly-braces-)
7. [React Fragments (`<React.Fragment>` & `<>...</>`)](#7-react-fragments-reactfragment--)
8. [How to Organize a React Project Professionally](#8-how-to-organize-a-react-project-professionally)
9. [React Props & Hooks](#9-react-props--hooks)
10. [Important Links & Quick Revision Checklist](#10-important-links--quick-revision-checklist)

---

## 1. React.js Introduction, Component-Based Architecture & Advantages

**React.js** is an open-source **JavaScript library** (created by Meta) for building fast, interactive, **component-based User Interfaces (UIs)** for Single Page Applications (SPAs).

### Component-Based Architecture
Instead of writing one giant HTML page and manually manipulating DOM nodes with `document.getElementById()`, React splits the UI into **small, independent, reusable building blocks** called **components** (`Header`, `Sidebar`, `ProjectCard`, `Footer`).

```text
App (Root Component)
├── HeaderBar
├── Workspace
│   ├── EditorSidebar
│   ├── ResumePreview
│   └── AtsAnalyzer
└── Footer
```

### Key Advantages of React
| Advantage | Why It Matters |
|---|---|
| **Reusable Components** | Write a UI card or button once and reuse it anywhere with different `props`. |
| **Virtual DOM & Fast Updates** | React keeps a lightweight JavaScript representation of the DOM, computes the minimal diff (reconciliation), and updates only the changed parts. |
| **Declarative UI** | You describe *what* the UI should look like for a given state (`{count}`), and React handles *how* to update the DOM. |
| **Unidirectional Data Flow** | Data flows cleanly top-down (Parent → Child via `props`), making bugs easier to trace. |
| **Rich Ecosystem** | Works seamlessly with Vite, React Router, Tailwind/CSS, REST APIs, and full-stack MERN backends. |

---

## 2. React Folder Structure (Complete File & Folder Breakdown)

When scaffolded with **Vite** (`npm create vite@latest my-react-app -- --template react`), a React project has this structure:

```text
my-react-app/
├── node_modules/         # Installed third-party libraries (never push to GitHub)
├── public/               # Static files copied directly (favicons, robots.txt)
├── index.html            # Single HTML page containing <div id="root"></div>
├── package.json          # Project metadata, dependencies (react, react-dom) & scripts (dev, build, lint)
├── package-lock.json     # Exact locked dependency versions for reproducible installs
├── vite.config.js        # Vite bundler & plugin configuration
├── .gitignore            # Excludes node_modules, dist, and local env files
└── src/                  # Main application source code
    ├── main.jsx          # Entry JS file: mounts React onto #root
    ├── App.jsx           # Root component composing the application layout
    ├── App.css           # Component-level styles for App
    ├── index.css         # Global base resets & font defaults
    ├── assets/           # Imported images, icons, SVGs bundled by Vite
    └── components/       # Reusable UI building blocks (Header, Footer, Cards, Modals)
```

> **Tip:** Always place source `.jsx` and `.css` modules inside `src/` so Vite bundles and optimizes them into `dist/` during `npm run build`.

---

## 3. React Application Execution Flow (0 → 5 Step Process)

Understanding how React boots from an empty HTML shell to an interactive webpage:

| Step | Stage | What Happens |
|:---:|---|---|
| **Step 0** | **Dev Server / Bundle Start** | `npm run dev` starts Vite (`localhost:5173`), or a browser opens the built `dist/index.html`. |
| **Step 1** | **Load `index.html`** | Browser reads `index.html` containing `<div id="root"></div>` and `<script type="module" src="/src/main.jsx">`. |
| **Step 2** | **Execute `src/main.jsx`** | Browser runs `main.jsx`, importing `createRoot` from `react-dom/client` and `App` from `./App.jsx`. |
| **Step 3** | **Mount Root (`createRoot`)** | `createRoot(document.getElementById('root')).render(<App />)` attaches React to `#root`. |
| **Step 4** | **JSX Transform & Component Tree** | Vite/Babel converts `<App />` and child JSX into JS element trees (Virtual DOM). |
| **Step 5** | **DOM Commit & Reactive Re-render** | React renders the UI into the real browser DOM. Whenever state changes (`setCount`), only the affected DOM nodes re-render. |

```jsx
// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

---

## 4. React Component Types — Class vs. Function Components

React supports two ways to define components. Modern React **almost exclusively uses Function Components** alongside Hooks.

| Feature | Function Component (Modern Standard) | Class Component (Legacy) |
|---|---|---|
| **Syntax** | Plain JavaScript function returning JSX | ES6 `class extends React.Component` with `render()` |
| **State Management** | Clean `useState` / `useReducer` Hooks | Verbose `this.state` & `this.setState()` |
| **Lifecycle Effects** | Unified `useEffect` Hook | Split `componentDidMount`, `componentDidUpdate`, `componentWillUnmount` |
| **`this` Binding** | Not needed — zero `this` bugs | Requires manual `.bind(this)` or arrow methods |
| **Readability** | Short, composable, easy to reuse logic via custom hooks | Boilerplate-heavy |

```jsx
// ✅ Function Component (Modern React standard)
function WelcomeCard({ name }) {
  return <h2>Welcome back, {name}!</h2>;
}

// 🕰️ Class Component (Older legacy pattern)
class WelcomeCardLegacy extends React.Component {
  render() {
    return <h2>Welcome back, {this.props.name}!</h2>;
  }
}
```

---

## 5. React Basic Syntax — Components & Reusable UI

Every React Function Component follows three core rules:
1. **PascalCase naming:** Component names **must** start with an uppercase letter (`Header`, `ProjectCard`, not `header` or `projectCard`) so React treats `<Header />` as a component instead of an HTML tag.
2. **Return valid JSX:** A single root JSX tree (or `null`).
3. **Export & Import cleanly:** Use `export default` or named exports so any page or parent component can compose `<Header />` multiple times.

```jsx
// src/components/Header/Header.jsx
export default function Header() {
  return (
    <header className="site-header">
      <h1>My First React Page</h1>
    </header>
  );
}
```

---

## 6. What is JSX — Babel Compilation & Curly Braces `{}`

**JSX (JavaScript XML)** lets you write HTML-like UI markup directly inside JavaScript files.

### How Babel / Vite Compiles JSX
Browsers **do not understand JSX directly**. Build tools like **Babel** (or Vite's Rollup/Oxc/SWC transform) compile JSX into regular JavaScript calls before it runs in the browser:

```jsx
// What you write (JSX)
const heading = <h1 className="title">Hello React</h1>;

// What Babel compiles it into (JavaScript)
const heading = React.createElement('h1', { className: 'title' }, 'Hello React');
```

### JSX Rules to Remember
1. Use **`className`** instead of `class`, and **`htmlFor`** instead of `for` (because `class` and `for` are reserved JS keywords).
2. Close **every tag**, including self-closing tags: `<img />`, `<input />`, `<br />`, `<hr />`.
3. Return **one parent element** (wrap multiple elements in a container or a React Fragment).

### Using Curly Braces `{}` in JSX
Curly braces `{}` open a "portal into JavaScript" inside JSX for variables, math, function calls, array `.map()`, and ternary conditions:

```jsx
function ProfileBanner() {
  const userName = 'Rutuja';
  const score = 89;

  return (
    <div className="banner">
      <h2>Developer: {userName.toUpperCase()}</h2>
      <p>Readiness: {score >= 75 ? 'Strong Match' : 'Needs Work'}</p>
    </div>
  );
}
```

> **Note:** Inside JSX `{}` you write **expressions** (things that produce a value, like ternary `? :` or `.map()`), **not** statements (`if/else` or `for` loops).

---

## 7. React Fragments (`<React.Fragment>` & `<>...</>`)

Because a React component must return a single root node, wrapping siblings in an unnecessary `<div>` adds clutter to the DOM (breaking Flexbox/Grid layouts or `<table>`/`<ul>` semantics).

**React Fragments** let you group elements **without adding any extra DOM node**:

```jsx
// Short syntax (most common)
function UserMeta() {
  return (
    <>
      <span>Nashik, India</span>
      <span>AI & DS Student</span>
    </>
  );
}

// Explicit syntax (required when passing a `key` inside `.map()`)
import { Fragment } from 'react';

function SkillRows({ groups }) {
  return groups.map((group) => (
    <Fragment key={group.id}>
      <dt>{group.category}</dt>
      <dd>{group.items}</dd>
    </Fragment>
  ));
}
```

---

## 8. How to Organize a React Project Professionally

As projects grow beyond one `App.jsx` file (like **SkillSight** and **GitPulse** in `mini-projects/`), grouping code by **responsibility** keeps components small, readable, and maintainable:

```text
src/
├── main.jsx                  # Entry point mounting <App />
├── App.jsx                   # Top-level state coordination & layout shell
├── components/               # Reusable UI components (e.g. Header/, Footer/, Modals/)
├── data/                     # Static presets, demo JSON & configuration constants
├── services/                 # API fetch layers (e.g. githubApi.js)
├── utils/                    # Pure helper functions (ATS scoring, formatters, storage)
├── hooks/                    # Custom reusable hooks (when shared across features)
└── styles/                   # Theme variables, layout CSS & print stylesheets
```

### Best Practices
- Keep **pure business logic** (`atsAnalyzer.js`) and **API calls** (`githubApi.js`) separate from JSX presentation components.
- Keep components single-purpose (e.g. split `EditorSidebar`, `ResumePreview`, and `AtsAnalyzer`).
- Keep **zero secrets** (`GITHUB_TOKEN`, API keys) inside `src/`—route authenticated API calls through a server/serverless proxy (`/api/github.js`).

---

## 9. React Props & Hooks

### A. React Props (Component Inputs)
**Props** (*properties*) are **read-only inputs** passed from a parent component down to a child component so the same UI template can display dynamic data.

```jsx
// Parent passes props down
<ProjectCard
  title="SkillSight ATS Studio"
  techStack="React 19, Vite, CSS3"
  stars={12}
/>

// Child receives & destructures props cleanly
function ProjectCard({ title, techStack, stars = 0 }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{techStack}</p>
      <span>★ {stars}</span>
    </article>
  );
}
```

- **Important Rule:** Props are **immutable** inside the child (`props.title = '...'` is forbidden). Children notify parents of changes by calling callback props like `onSelect`, `onDelete`, or `onAddSkill`.

---

### B. React Hooks Overview
**Hooks** are built-in functions (`use...`) that let Function Components manage state, side effects, DOM refs, and performance optimizations.

| Hook | Purpose | Example Use in Day 06 Apps |
|---|---|---|
| **`useState`** | Store & update local component state (`const [val, setVal] = useState(init)`) | Counter in `my-react-app`; `resume` state & active editor tab in `SkillSight`. |
| **`useEffect`** | Run side effects after render (API fetch, `localStorage` sync, event listeners) | Syncing `data-theme` & `localStorage`; cancelling stale `fetch()` with `AbortController` in `GitPulse`. |
| **`useMemo`** | Cache expensive derived calculations until dependencies change | Recomputing ATS score & keyword diffs in `SkillSight`; sorting/filtering repos in `GitPulse`. |
| **`useCallback`** | Memoize a function reference between renders | Stable `runComparison` fetcher in `GitPulse`. |
| **`useRef`** | Hold mutable values or DOM element references without triggering re-renders | Triggering hidden `<input type="file">` clicks in `HeaderBar` & `EditorSidebar`. |

```jsx
import { useState, useEffect } from 'react';

function ClickCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Clicks: ${count}`;
  }, [count]);

  return (
    <button onClick={() => setCount((prev) => prev + 1)}>
      Clicked {count} times
    </button>
  );
}
```

### Two Golden Rules of Hooks
1. **Only call Hooks at the top level** of your React component (never inside `if` conditions, `for` loops, or nested callbacks).
2. **Only call Hooks from React functions** (Function Components or custom `use*` hooks).

---

## 10. Important Links & Quick Revision Checklist

### Useful References
- [React Official Docs — Learn React (`react.dev`)](https://react.dev/learn)
- [Describing the UI (JSX, Fragments & Props)](https://react.dev/learn/describing-the-ui)
- [Managing State & Effects](https://react.dev/learn/managing-state)
- [React Hooks Reference](https://react.dev/reference/react/hooks)
- [Vite Official Guide](https://vite.dev/guide/)
- [Day 06 Live Project 1 — SkillSight ATS Studio](https://skillsight-ats-resume.vercel.app/)
- [Day 06 Live Project 2 — GitPulse API Comparator](https://gitpulse-api-comparator.vercel.app/)

### Quick Revision Checklist
- [x] Explain React's **Component-Based Architecture** and **Virtual DOM** advantage
- [x] Identify every file in a Vite React folder (`index.html`, `package.json`, `main.jsx`, `App.jsx`, `src/`)
- [x] Walk through the **0 → 5 step React startup flow**
- [x] Contrast **Class vs. Function components**
- [x] Write clean **JSX** with `className`, single root/Fragments (`<>...</>`), and curly braces `{}`
- [x] Organize a scalable React app cleanly (`components/`, `data/`, `services/`, `utils/`, `styles/`)
- [x] Pass read-only **`props`** down and manage reactive UI with **`useState`** & core **Hooks**
