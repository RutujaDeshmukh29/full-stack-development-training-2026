<div align="center">

# ⚡ Day 04 — JavaScript & Client-Side Interactivity

**Full Stack Development Training 2026 • 12 December 2026**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

*From variables, operators, conditionals, loops, functions, arrays, and objects to DOM manipulation and an interactive Student Management Dashboard.*

[⬅️ Back to Training Home](../README.md) •
[📝 Study Notes](./notes.md) •
[💻 Session Examples](./examples) •
[🧪 Exercise — Student Dashboard](./exercises) •
[💧 Mini-Project — PrepTrack Pro](./mini-project) •
[🌐 Live Demo](https://preptrack-developerstudy-and-goal-t.vercel.app/)

</div>

---

## 📖 Overview

Day 04 focused on **JavaScript and Client-Side Interactivity** (stored inside the `Day-04-Core-Java/` directory in the training track). Moving from static HTML5 and styled CSS3/Bootstrap layouts, the session covered how JavaScript adds logic, data handling, and live DOM updates directly in the browser.

The day wrapped up with a hands-on **Student Management System Dashboard (`EduManage`)** combining multiple form inputs, regex validation, arrays of objects, live search filtering, `localStorage` persistence, and dynamic table row creation/deletion.

---

## 📂 Folder Structure

```text
Day-04-Core-Java/
├── README.md                        ← You are here
├── notes.md                         ← Detailed Day 04 JavaScript & DOM notes
├── examples/                        ← Live code practiced during the session
│   ├── index.html                   ← Operators (arithmetic, assignment, comparison, logical) & if/else/switch
│   ├── demo_function.html           ← Normal functions, parameterized functions, return values & innerHTML
│   └── inputform.html               ← Form input reading (.value), onclick event & table cell update
├── exercises/                       ← Instructor-assigned Day 04 exercise
│   └── index.html                   ← EduManage Student Dashboard (add, validate, search, delete & localStorage)
└── mini-project/                    ← Day 04 Portfolio Mini-Project (PrepTrack Pro)
    ├── README.md                    ← Standalone project README + live Vercel link
    ├── index.html                   ← Crystal Flow Liquid-Glass study tracker UI
    ├── styles.css                   ← Aqua Lagoon & Deep Ocean responsive glassmorphism
    └── app.js                       ← Full CRUD, modal edit, chart, timer & JSON export/import
```

---

## 🎯 Topics Covered

1. **JavaScript Setup:** Inline (`onclick`), Internal (`<script>`), and External (`<script src="...">`)
2. **Variables:** `var`, `let`, and `const` (scope, reassignment, and best practices)
3. **Data Types:** Primitives (`String`, `Number`, `Boolean`, `Undefined`, `Null`) & Reference types (`Array`, `Object`, `Function`)
4. **Operators:** Arithmetic, Assignment, Comparison (`===`, `!==`), Logical (`&&`, `||`, `!`), and Increment/Decrement (`++`, `--`)
5. **Conditional Statements:** `if`, `else`, `else if`, and `switch` (`case`, `break`, `default`)
6. **Loops:** `for`, `while`, `do...while`, `for...of`, and `forEach()`
7. **Functions:** Normal functions, functions with parameters, and functions with `return` statements
8. **Arrays & Methods:** `push()`, `pop()`, `filter()`, `some()`, `forEach()`, `map()`, `includes()`, `length`
9. **Objects:** Object literals (`{ name, rollNo, mobile }`), property access, and JSON serialization
10. **DOM Selection Methods:** `getElementById()`, `querySelector()`, `querySelectorAll()`, `getElementsByClassName()`
11. **DOM Content & Manipulation:** `innerHTML`, `textContent`, `.value`, `createElement()`, `appendChild()`, `insertRow()`, `addEventListener()`
12. **Student Dashboard CRUD:** Multi-input form handling, validation, live search, delete confirmation, and `localStorage` persistence

---

## 💻 Session Examples (`examples/`)

| File | Description | Key Concepts Practiced | Link |
|---|---|---|---|
| `index.html` | **Operators & Conditionals Lab** — console-logged experiments with arithmetic, shorthand assignment, increment/decrement, strict equality (`===`), `if/else` checks (marks, voting age, pass/fail), and `switch` cases (vowel/consonant & even/odd) | `let`, `+ - * / %`, `+= -= *= /= %=`, `++ --`, `===`, `!==`, `if/else`, `switch/case/default` | [examples/index.html](./examples/index.html) |
| `demo_function.html` | **Functions & DOM Output** — compares a parameterless function (`addition()`), a parameterized function (`addp(a, b)`), and return values (`addr(a, b)`), displaying results via `innerHTML` and `console.log()` | `var`, `let`, `function`, parameters, `return`, `document.getElementById().innerHTML` | [examples/demo_function.html](./examples/demo_function.html) |
| `inputform.html` | **Interactive Input Form** — captures user input on button click (`onclick="formsubmit()"`), writes it into a table cell, and clears the input box | `onclick`, `.value`, `.innerHTML`, input reset | [examples/inputform.html](./examples/inputform.html) |

---

## 🧪 Exercise (`exercises/`)

### EduManage — Student Management System — [exercises/index.html](./exercises/index.html)

**Objective:** Build a responsive, interactive **Student Dashboard** styled with **Bootstrap 5.3.3** & **Bootstrap Icons** that manages student records completely on the client side using JavaScript.

**Implemented Features:**
- **Dashboard Overview & Live Counters:** Topbar and stat card displaying live student totals (`#totalStudents` and `#recordCount`).
- **Multi-Input Registration Form (`#studentForm`):** Collects **Full Name**, **Roll Number**, and **Mobile Number** (`maxlength="10"`).
- **Client-Side Validation:** Prevents empty submissions, checks name letters (`/^[a-zA-Z ]+$/`), enforces 10-digit mobile numbers (`/^[0-9]{10}$/`), and blocks duplicate roll numbers using `students.some(...)`.
- **Objects, Arrays & `localStorage`:** Stores each student as `{ name, rollNo, mobile }` inside a `students` array persisted via `localStorage.setItem("students", JSON.stringify(students))`.
- **Live Search & Dynamic Table Rendering:** Filters rows in real time as you type in `#search` using `students.filter(...)`, builds table cells with `insertRow()` / `insertCell()`, and appends a **Delete** button (`document.createElement("button")`) for each student.
- **Delete with Confirmation:** `deleteStudent(rollNo)` asks via `confirm()`, filters out the matching record, updates `localStorage`, and refreshes the table and counts.

---

## 💧 Mini-Project (`mini-project/`)

### PrepTrack Pro — Developer Study & Goal Tracker — [mini-project/README.md](./mini-project/README.md)

- **🌐 Live Demo (Vercel):** [https://preptrack-developerstudy-and-goal-t.vercel.app/](https://preptrack-developerstudy-and-goal-t.vercel.app/)
- **Overview:** An upgraded **Crystal Flow Liquid-Glass** study & DSA goal tracking dashboard built with pure HTML5, CSS3, and Vanilla JavaScript.
- **Core Capabilities:**
  - Full CRUD + inline Edit Modal (`openEditModal`, `saveEditedRecord`), duplicate-safe topic validation, and confirmation delete.
  - Real-time KPI metrics, editable Weekly Hours Goal, and a dynamic **Hours by Category** bar chart.
  - Built-in **Focus Stopwatch** (`Start / Pause / Reset / Apply to Hours`), Table/Card dual view switcher, multi-filter + sort, JSON backup export/import, clipboard progress summary, and Dark/Light theme toggle persisted in `localStorage`.

---

## 🔗 Useful Links & References

| Resource | Link |
|---|---|
| **MDN — JavaScript Guide** | [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) |
| **MDN — DOM Introduction** | [https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction) |
| **MDN — Array Methods** | [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) |
| **MDN — Window.localStorage** | [https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) |
| **JavaScript.info (Modern JS Tutorial)** | [https://javascript.info/](https://javascript.info/) |
| **W3Schools — JavaScript Tutorial** | [https://www.w3schools.com/js/](https://www.w3schools.com/js/) |
| **Bootstrap 5.3 Docs (used in Dashboard)** | [https://getbootstrap.com/docs/5.3/getting-started/introduction/](https://getbootstrap.com/docs/5.3/getting-started/introduction/) |
| **Bootstrap Icons (used in Dashboard)** | [https://icons.getbootstrap.com/](https://icons.getbootstrap.com/) |

---

## ⚡ How to Run

1. Open any `.html` file inside `examples/` or `exercises/` in your browser (or via **Live Server** in VS Code).
2. For `examples/index.html` and `examples/demo_function.html`, press **`F12`** (or `Ctrl + Shift + I`) and open the **Console** tab to inspect `console.log()` outputs.

---

## ✅ Day 04 Checklist

- [x] Practiced JS operators, comparisons, `if/else`, and `switch` (`examples/index.html`)
- [x] Practiced normal, parameterized, and returning functions (`examples/demo_function.html`)
- [x] Practiced form input capture and DOM updates (`examples/inputform.html`)
- [x] Built the EduManage Student Dashboard CRUD app with search, delete & `localStorage` (`exercises/index.html`)
- [x] Built & deployed **PrepTrack Pro** mini-project ([Live on Vercel](https://preptrack-developerstudy-and-goal-t.vercel.app/))
- [x] Documented Day 04 overview (`README.md`) and study notes (`notes.md`)

---

<div align="center">

⬅️ [Day 03 — Bootstrap](../Day-03-Bootstrap/README.md) • [Repository Home](../README.md) • 📝 [Day 04 Notes](./notes.md) • ➡️ [Day 05 — SQL](../Day-05-SQL/README.md)

</div>
