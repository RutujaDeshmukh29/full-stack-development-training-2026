# ⚛️ Sample React Demo — Student Information Cards (`With & Without Props`)

A clean, beginner-friendly **React 19 + Vite 8** classroom starter created during Day 06 to demonstrate:
1. Standard modular React folder structure (`asset/`, `component/`, `pages/`, `css/`)
2. How components boot, route, and render inside `App.jsx`
3. The difference between building a component **without props** (static/hardcoded) vs **with props** (reusable across multiple students)

---

## 🔄 How Things Flow & Route

This demo runs as a single-page React layout with section hash navigation (`#home`, `#cards`, `#footer`) inside [`Navbar`](./src/component/navbar.jsx):

```mermaid
flowchart TD
    HTML["index.html (&lt;div id='root'&gt;)"] --> Main["src/main.jsx (createRoot Mount)"]
    Main --> App["src/App.jsx (Root Layout)"]

    App --> Nav["Navbar.jsx (#home, #cards, #footer links)"]
    App --> Home["pages/home.jsx (Student Page)"]
    App --> Foot["Footer.jsx"]

    Home -->|"name='Rutuja Deshmukh', rollNo='21'"| C1["Card.jsx #1"]
    Home -->|"name='Kaveri Ahire', rollNo='22'"| C2["Card.jsx #2"]
    Home -->|"name='Rajshree Patil', rollNo='23'"| C3["Card.jsx #3"]
```

### Step-by-Step Execution
1. [`index.html`](./index.html) loads `/src/main.jsx` and provides the `<div id="root"></div>` mount point.
2. [`src/main.jsx`](./src/main.jsx) imports `App` and renders it inside `React.StrictMode`.
3. [`src/App.jsx`](./src/App.jsx) composes three blocks in order: `<Navbar />`, `<Home />`, and `<Footer />`.
4. [`src/component/navbar.jsx`](./src/component/navbar.jsx) provides section links (`#home` → `<main>`, `#cards` → card section, `#footer` → `<footer>`).
5. [`src/pages/home.jsx`](./src/pages/home.jsx) imports [`Card`](./src/component/card.jsx) once and reuses it three times by passing different **props**.

---

## 🧩 Concept: Without Props vs. With Props

### 1. Without Props *(Static / Single Student)*
Without props, `Card` takes no inputs and hardcodes one fixed student inside JSX:

```jsx
function Card() {
  return (
    <article className="demo-card student-card">
      <h3>Student Profile</h3>
      <p>Student Name: Rutuja Deshmukh</p>
      <p>Roll No: 21</p>
      <p>Department: AI &amp; Data Science</p>
    </article>
  );
}
```
- **Limitation:** Even if you render `<Card />` three times in `home.jsx`, all three cards show the exact same student (`Rutuja Deshmukh`).

### 2. With Props *(Current Implementation — Dynamic & Reusable)*
With props, [`src/component/card.jsx`](./src/component/card.jsx) accepts `{ name, rollNo, department }` and renders `{name}`, `{rollNo}`, `{department}` dynamically:

```jsx
function Card({ name, rollNo, department }) {
  return (
    <article className="demo-card student-card">
      <span className="demo-card-badge">Student Information</span>
      <h3>Student Profile</h3>
      <div className="student-row">
        <span>Student Name</span>
        <strong>{name}</strong>
      </div>
      <div className="student-row">
        <span>Roll No</span>
        <strong>{rollNo}</strong>
      </div>
      <div className="student-row">
        <span>Department</span>
        <strong>{department}</strong>
      </div>
    </article>
  );
}
```

Then [`src/pages/home.jsx`](./src/pages/home.jsx) renders multiple students cleanly from one component:

```jsx
<Card name="Rutuja Deshmukh" rollNo="21" department="AI & Data Science" />
<Card name="Kaveri Ahire" rollNo="22" department="AI & Data Science" />
<Card name="Rajshree Patil" rollNo="23" department="AI & Data Science" />
```

---

## 📂 Folder Structure

```text
sample-react-demo/
├── public/
│   └── favicon.svg                 # Browser tab icon
├── index.html                      # Entry HTML container (#root)
├── package.json                    # React 19.3.1 & Vite 8.4.0 scripts
├── vite.config.js                  # Vite React plugin configuration
├── README.md                       # Project documentation (you are here)
└── src/
    ├── asset/
    │   └── sample-banner.svg       # Static vector asset
    ├── component/
    │   ├── navbar.jsx              # Top navigation bar (#home, #cards, #footer)
    │   ├── card.jsx                # Reusable Student Information card (receives props)
    │   └── footer.jsx              # Page footer
    ├── pages/
    │   └── home.jsx                # Renders 3 <Card /> components with student props
    ├── css/
    │   ├── navbar.css              # Navbar layout styling
    │   └── home.css                # Student card layout & responsive wrap styling
    ├── App.jsx                     # Root component combining Navbar, Home & Footer
    ├── App.css                     # App wrapper & footer styling
    ├── index.css                   # Global reset & typography
    └── main.jsx                    # React createRoot entry mount
```

---

## 🚀 Run Locally

```powershell
cd "Day-06-React-JS/sample-react-demo"
npm install
npm run dev
```

Build for production:
```powershell
npm run build
```
