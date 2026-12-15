<div align="center">

# 👗 CLOSH — Minimalist Fashion Storefront (React + Vite)

**Modular React Component Architecture • Interactive Filtering & Sorting • Shopping Bag Counter**

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive%20Grid-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Oxlint](https://img.shields.io/badge/Lint-0%20Errors-10B981?style=for-the-badge)

*A clean, beginner-friendly **React 19** storefront built during Day 06 (`React.js Introduction`) demonstrating modular component separation (`Navbar`, `Breadcrumbs`, `Filters`, `Toolbar`, `Card`, `Footer`), static local image imports (`src/asset/`), unidirectional `props` flow, and interactive `useState` filtering.*

[🚀 App Entry](./src/App.jsx) •
[🛍️ Home Page](./src/pages/home.jsx) •
[🧩 Components](./src/component) •
[🎨 Styles](./src/css)

</div>

---

## 📖 Overview

**CLOSH** is an editorial women's apparel storefront page organized around a clean, scalable React folder structure (`asset/`, `component/`, `pages/`, `css/`). Each UI block on the page lives in its own `.jsx` component file and communicates via simple React `props` and `useState` hooks.

---

## ✨ Key Features

| Component / Area | File | What It Does |
|---|---|---|
| **Navigation Bar** | [`src/component/navbar.jsx`](./src/component/navbar.jsx) | Editorial `CLOSH` wordmark, navigation links (`Home`, `Shop`, `About`, `Help`), and search, account, and shopping bag icons with a live item counter badge. |
| **Page Header & Breadcrumbs** | [`src/component/breadcrumbs.jsx`](./src/component/breadcrumbs.jsx) | Centered **`Clothes`** category title with `Home / Clothes` navigation trail. |
| **Interactive Filter Sidebar** | [`src/component/filters.jsx`](./src/component/filters.jsx) | Filters catalog items live by **Size** (`XS`–`XL`), **Color swatches**, and **Price range** (`All Prices`, `Under $50`, `$50 – $100`, `$100+`) with a 1-click **Clear** reset. |
| **Display & Sorting Bar** | [`src/component/toolbar.jsx`](./src/component/toolbar.jsx) | Displays live matched item count (`Showing 3 items`) and sorts products (`Featured`, `Price: Low to High`, `Price: High to Low`). |
| **Reusable Product Card** | [`src/component/card.jsx`](./src/component/card.jsx) | Displays studio product photography, title, formatted price, available color swatch dots, and an interactive **`+ Bag`** button. |
| **Minimal Footer** | [`src/component/footer.jsx`](./src/component/footer.jsx) | Clean footer displaying `CLOSH` branding and copyright notice. |

---

## 🔄 Component Hierarchy & Data Flow

```mermaid
flowchart TD
    App["App.jsx (bagCount state)"] --> Navbar["Navbar (bagCount prop)"]
    App --> Home["Home.jsx (size, color, price, sort state)"]
    App --> Footer["Footer.jsx"]

    Home --> Breadcrumbs["Breadcrumbs.jsx"]
    Home --> Filters["Filters.jsx"]
    Home --> Toolbar["Toolbar.jsx"]
    Home --> Cards["Card.jsx (mapped from filteredProducts)"]
```

---

## 📂 Folder Structure

```text
my-react-app/
├── public/                           # Static public assets (favicon.svg, icons.svg)
├── index.html                        # Entry HTML with #root and Cormorant Garamond + Inter fonts
├── package.json                      # React 19.3.1, Vite 8.4.0 & Oxlint scripts
├── vite.config.js                    # Vite configuration
├── .gitignore                        # Excludes node_modules, dist & editor files
├── README.md                         # Project documentation (you are here)
└── src/
    ├── asset/                        # Local studio product photos imported cleanly in JSX
    │   ├── product1.jpg              # Belted Black Dress
    │   ├── product2.jpg              # Long Sleeve Ribbed Top
    │   └── product3.jpg              # Tailored Blazer Coat
    ├── component/                    # Single-purpose UI components
    │   ├── navbar.jsx
    │   ├── breadcrumbs.jsx
    │   ├── filters.jsx
    │   ├── toolbar.jsx
    │   ├── card.jsx
    │   └── footer.jsx
    ├── pages/
    │   └── home.jsx                  # Main Clothes catalog page combining filters & product grid
    ├── css/
    │   ├── navbar.css                # Navbar layout, responsive stacking & bag badge
    │   └── home.css                  # Shop 2-column grid, filters, cards & responsive breakpoints
    ├── App.jsx                       # Root layout composing Navbar, Home & Footer
    ├── App.css                       # App wrapper & footer styling
    ├── index.css                     # Global box-sizing & typography defaults
    └── main.jsx                      # React 19 createRoot mount
```

---

## 🚀 Getting Started

```powershell
cd "Day-06-React-JS/my-react-app"
npm install
npm run dev
```

### Lint, Build & Preview
```powershell
npm run lint
npm run build
npm run preview
```

---

## 👩‍💻 Author

**Rutuja Deshmukh** — B.E. (AI & Data Science), MET Bhujbal Knowledge City  
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
