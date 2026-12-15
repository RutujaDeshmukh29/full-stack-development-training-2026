<div align="center">

# 🖤 CLOSH® — Nocturn-Style Streetwear & Apparel Storefront (React + Vite)

**Multi-Page React Router 7 Architecture • Nocturn Dark Editorial UI • INR (`₹`) Pricing • Thematic PDF Invoice Generator**

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/React%20Router-7.18.7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![jsPDF](https://img.shields.io/badge/PDF%20Invoice-jsPDF-FF3B30?style=for-the-badge)
![Oxlint](https://img.shields.io/badge/Lint-0%20Errors-10B981?style=for-the-badge)
[![Live Site](https://img.shields.io/badge/Vercel-Live%20Demo-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://closh-streetwear-store.vercel.app/)

*A full multi-page **React 19** fashion e-commerce storefront styled after the Nocturn dark editorial design system (`#0A0A0A` jet black canvas, `#141414` elevated panels, `#2B2B2B` hairline borders, `#FF3B30` crimson accents, sharp `0px` corners, and **Barlow Condensed + IBM Plex Mono + Manrope** typography), featuring complete **Indian Rupee (`₹`)** pricing, multi-criteria live filtering, `localStorage` persistence, a campaign lookbook modal, and a downloadable **Nocturn-themed A4 PDF Invoice generator**.*

[🌐 Live Site (Vercel)](https://closh-streetwear-store.vercel.app/) •
[🚀 App Entry](./src/App.jsx) •
[🏠 Landing Page](./src/pages/landing.jsx) •
[🛍️ Shop Catalog](./src/pages/home.jsx) •
[🧾 Bag & Checkout](./src/pages/cart.jsx) •
[📄 PDF Invoice Engine](./src/utils/generateInvoicePdf.js)

</div>

---

## 📖 Overview & Visual Design System

**CLOSH®** combines structured wardrobe essentials with an unapologetic dark editorial streetwear aesthetic (`DROP 010 / AFTERHOURS`):

| Design Token | Value | Usage Across UI |
|---|---|---|
| `--jet` | `#0A0A0A` | Primary full-bleed canvas background |
| `--panel` / `--card` | `#141414` / `#121212` | Countdown band, filter sidebar, bag drawer, product frames, cart summary |
| `--line` | `#2B2B2B` | `1px` sharp structural dividers & grid borders (`--radius: 0px`) |
| `--white` / `--concrete` | `#FFFFFF` / `#8C8C8C` | High-contrast display titles & muted monospace metadata |
| `--red` | `#FF3B30` | Hero `"EVERYONE."`, section periods (`.`), `03 / THE INNER CIRCLE` band, stamps, active underlines & PDF invoice highlights |
| **Typography** | `Barlow Condensed` + `IBM Plex Mono` + `Manrope` | Oversized condensed display headings, uppercase tracked mono labels/arrows (`↗`), and crisp tabular INR (`₹`) body text |

---

## 🗺️ Application Routes (Multi-Page SPA)

Routing is powered by `BrowserRouter` in [`src/App.jsx`](./src/App.jsx) with [`vercel.json`](./vercel.json) handling SPA fallback rewrites on Vercel:

| Route | Page Component | Purpose |
|---|---|---|
| `/` | [`Landing`](./src/pages/landing.jsx) | Editorial hero collage (`NOT FOR EVERYONE.`), live ticking countdown (`23 DECEMBER 2026`), `01 / AFTERHOURS.` featured 6-piece drop grid, marquee ticker, `02 / NO CURFEW.` campaign gallery + Lookbook modal trigger, `#waitlist` red newsletter band, and `04 / THE MINDSET` manifesto. |
| `/shop` | [`Home`](./src/pages/home.jsx) | Full 8-piece Drop 010 catalog with URL-synced category tabs (`?category=Dresses`), wishlist filter (`?wishlist=1`), left sidebar filters (`Category`, `Size`, `8 Color Swatches`, `INR Price Brackets`), live search, 2/3-column grid toggle, and price sorting. |
| `/product/:id` | [`ProductDetail`](./src/pages/productDetail.jsx) | Dedicated garment detail page with tone swatches, size selector, quantity stepper, `#FF3B30` `✓ ADD ANOTHER` feedback + `VIEW BAG ↗`, fabric/shipping accordions, and related silhouettes. |
| `/cart` | [`Cart`](./src/pages/cart.jsx) | Full-page shopping bag (`YOUR BAG.`) with itemized variant controls, `THE DAMAGE` checkout summary panel, billing inputs (`Name`, `City`), expandable Nocturn invoice slip preview, and **1-click Nocturn-themed A4 PDF Invoice download**. |
| `/about` | [`About`](./src/pages/about.jsx) | Studio philosophy (`TAILORED FOR AFTER DARK MOVEMENT.`), lookbook triptych, and craft pillars (`Natural Fibers First`, `Architectural Cuts`, `Zero-Noise Drops`). |
| `/help` | [`Help`](./src/pages/help.jsx) | Interactive garment size chart (`XS`–`XL`), INR shipping & 30-day return FAQs (`₹5,999` free express threshold), and studio contact transmission form. |
| `*` | `Navigate to="/"` | Fallback redirect ensuring unknown paths land cleanly on Home. |

---

## 🔄 Control Flow & Data Flow

### 1. Application Control Flow (Navigation & Interactions)

```mermaid
flowchart LR
    HTML["index.html (#root + Fonts)"] --> Main["main.jsx (StrictMode Mount)"]
    Main --> App["App.jsx (BrowserRouter + Root State)"]

    App --> Scroll["ScrollHandler (Smooth #hash / Top reset)"]
    App --> Nav["Navbar.jsx (Announcement + Search + Bag Counter 00)"]
    App --> Routes{"Routes (SPA Switcher)"}
    App --> Drawer["BagDrawer.jsx (Slide-Over Bag + PDF Invoice)"]
    App --> Modal["LookbookModal.jsx (5-Frame Campaign Gallery)"]
    App --> Foot["Footer.jsx (Columns + Oversized CLOSH Watermark)"]

    Routes -->|"/"| Landing["Landing.jsx"]
    Routes -->|"/shop"| Shop["Home.jsx"]
    Routes -->|"/product/:id"| Detail["ProductDetail.jsx"]
    Routes -->|"/cart"| Cart["Cart.jsx"]
    Routes -->|"/about"| About["About.jsx"]
    Routes -->|"/help"| Help["Help.jsx"]
```

### 2. Unidirectional Data Flow & Persistence

```mermaid
flowchart TD
    Data["products.js (PRODUCTS[8], CATEGORIES, SIZES, PRICE_RANGES, formatINR)"] --> Pages["Landing / Home / ProductDetail"]
    LS[("window.localStorage (closh_bag_items, closh_wishlist_ids)")] <-->|"Lazy init + useEffect sync"| AppState["App.jsx State (bagItems, wishlistIds, searchQuery, lastOrder)"]

    AppState -->|"Props + Callbacks (handleAddToBag, onToggleWishlist)"| Card["Card.jsx / ProductDetail.jsx"]
    Card -->|"Click + BAG ↗ or ♥"| AppState

    ShopURL["useSearchParams (?category, ?wishlist=1)"] <-->|"Sync URL Tabs & Wishlist Filter"| HomeFilter["Home.jsx Filter Pipeline (Category + Size + Color + INR Bracket + Search + Sort)"]
    HomeFilter --> Grid["Filtered Product Cards"]

    AppState -->|"items + lastOrder"| BagUI["BagDrawer.jsx & Cart.jsx"]
    BagUI -->|"GO TO CHECKOUT ↗"| OrderSnapshot["lastOrder Snapshot (invoiceNumber, items, customerMeta)"]
    BagUI -->|"DOWNLOAD INVOICE (PDF) ↓"| PDFGen["generateInvoicePdf.js (High-DPI Canvas -> jsPDF A4 Save)"]
    OrderSnapshot -->|"DOWNLOAD ORDER INVOICE PDF ↓"| PDFGen
```

### How Everything Works Together (Step-by-Step)
1. **Boot & Fonts (`index.html` → `main.jsx` → `App.jsx`):**
   - `index.html` loads `Barlow Condensed`, `IBM Plex Mono`, and `Manrope` from Google Fonts and mounts React 19 on `#root`.
2. **Centralized Root State (`src/App.jsx`):**
   - `App.jsx` holds the single source of truth for `bagItems`, `wishlistIds`, `searchQuery`, `bagOpen`, `orderPlaced`, `lastOrder`, and `lookbookState`.
   - `bagItems` and `wishlistIds` initialize lazily from `localStorage` (`closh_bag_items`, `closh_wishlist_ids`) and stay synchronized automatically via `useEffect`, so bag items survive hard refreshes.
   - `ScrollHandler` listens to `pathname` and `#hash` (e.g., `/#waitlist`), scrolling smoothly to sections or resetting scroll on route transitions.
3. **Catalog & INR Currency Engine (`src/data/products.js`):**
   - Stores all `8` products priced in INR (`₹1,999` to `₹7,499`), `FREE_SHIPPING_THRESHOLD = 5999` (`₹5,999`), `PRICE_RANGES` (`under3000`, `3000to6000`, `over6000`), `LOOKBOOK_FRAMES` (`5` editorial slides), and `formatINR()`.
4. **URL-Synchronized Filtering (`src/pages/home.jsx`):**
   - Category tabs and the wishlist filter read and write URL query parameters (`useSearchParams`), while `selectedSize`, `selectedColor`, `priceRange`, and `sortBy` filter and sort `PRODUCTS` cleanly on every render without redundant derived state.
5. **Keyed Component Reset Pattern (`ProductDetail.jsx` & `LookbookModal.jsx`):**
   - `ProductDetailContent` is keyed by `product.id` and `LookbookDialogContent` is keyed by `initialIndex`, cleanly resetting local component state (selected size, quantity, active lookbook slide) without `useEffect` `setState` cascading renders (`0` Oxlint warnings).
6. **Thematic Nocturn PDF Invoice Generator (`src/utils/generateInvoicePdf.js`):**
   - Triggered from **either** `BagDrawer.jsx` or `Cart.jsx` (both before checkout as an estimate and after `GO TO CHECKOUT ↗` using the saved `lastOrder` snapshot).
   - Waits for `document.fonts.ready`, renders an A4 (`1240×1754` px) Nocturn-styled canvas (`#0A0A0A` canvas, `#141414` `THE DAMAGE` box, `#FF3B30` top accent bar and `DROP 010` seal, itemized variants with color tones, native `₹` typography in `Manrope`, and bottom `CLOSH` watermark), and downloads `CLSH-YYYYMMDD-HHMM.pdf` via `jsPDF`.

---

## 📂 Complete Directory Structure

```text
my-react-app/
├── public/
│   ├── favicon.svg                    # App favicon
│   └── icons.svg                      # Static vector icons
├── index.html                         # Entry HTML (#root + Barlow Condensed, IBM Plex Mono, Manrope fonts)
├── package.json                       # React 19.3.1, React Router 7.18.7, jsPDF, Vite 8.4.0 & Oxlint
├── package-lock.json                  # Exact dependency lockfile
├── vite.config.js                     # Vite + @vitejs/plugin-react configuration
├── vercel.json                        # Vercel SPA rewrite rules (/(.*) -> /index.html)
├── .oxlintrc.json                     # Oxlint configuration
├── .gitignore                         # Ignores node_modules, dist & OS files
├── README.md                          # Complete documentation (you are here)
└── src/
    ├── asset/                         # 8 studio fashion photographs imported into Vite bundle
    │   ├── product1.jpg               # 01 Belted Black Dress (₹3,999)
    │   ├── product2.jpg               # 02 Long Sleeve Ribbed Top (₹2,499)
    │   ├── product3.jpg               # 03 Tailored Blazer Coat (₹6,499)
    │   ├── product4.jpg               # 04 Sage Linen Button Shirt (₹1,999)
    │   ├── product5.jpg               # 05 Classic Camel Trench Coat (₹7,499)
    │   ├── product6.jpg               # 06 Cream Pleated Trousers (₹3,499)
    │   ├── product7.jpg               # 07 Terracotta Satin Slip Dress (₹4,499)
    │   └── product8.jpg               # 08 Midnight Navy Trousers (₹2,299)
    ├── component/                     # Modular UI components
    │   ├── navbar.jsx                 # Announcement bar, wordmark, nav links, search bar, wishlist & 00 bag counter
    │   ├── bagDrawer.jsx              # Slide-over shopping bag, ₹5,999 free shipping bar & PDF invoice download
    │   ├── lookbookModal.jsx          # 5-frame dark editorial lookbook dialog with keyboard & arrow navigation
    │   ├── breadcrumbs.jsx            # Drop 010 catalog title header & HOME / DROP 010 trail
    │   ├── filters.jsx                # Category, Size, Color Swatches, INR Price Brackets & Wishlist sidebar
    │   ├── toolbar.jsx                # Live piece count, 2/3-col density toggle & sort selector
    │   ├── card.jsx                   # Nocturn product frame (DROP / 010 badge, ♡ toggle, ↗ quick link, color dots, + BAG ↗)
    │   └── footer.jsx                 # 3-column link directory, giant CLOSH watermark & BACK TO TOP ↑
    ├── pages/                         # Route-level views
    │   ├── landing.jsx                # / — Hero collage, live countdown, Afterhours drop grid, Campaign, Waitlist, Mindset
    │   ├── home.jsx                   # /shop — Tabbed & sidebar-filtered 8-piece Drop 010 catalog
    │   ├── productDetail.jsx          # /product/:id — Single garment detail, size/color picker, bag feedback & accordions
    │   ├── cart.jsx                   # /cart — Full bag view, THE DAMAGE summary, billing fields, invoice slip & PDF export
    │   ├── about.jsx                  # /about — Brand manifesto, studio triptych & craft pillars
    │   └── help.jsx                   # /help — Garment size chart, INR shipping/return FAQ & studio support form
    ├── css/                           # Modular theme & responsive stylesheets
    │   ├── navbar.css                 # Announcement bar, sticky header, mobile drawer & search bar styles
    │   ├── home.css                   # Shop tabs, filter sidebar, toolbar, Nocturn product cards & grid breakpoints
    │   └── pages.css                  # Landing hero collage, countdown, red waitlist band, cart, invoice card, detail & help
    ├── data/
    │   └── products.js                # Catalog items (₹), categories, sizes, colors, INR brackets, lookbook frames & formatINR()
    ├── utils/
    │   └── generateInvoicePdf.js      # Client-side Nocturn dark A4 canvas renderer + jsPDF exporter
    ├── App.jsx                        # Root BrowserRouter, global state, localStorage sync & modal/drawer orchestration
    ├── App.css                        # App shell, footer watermark grid & slide-over bag drawer styling
    ├── index.css                      # Global Nocturn CSS variables (--jet, --panel, --red, --line), reset & font setup
    └── main.jsx                       # React 19 createRoot entry point
```

---

## 🚀 Getting Started

### Run Locally
```powershell
cd "Day-06-React-JS/my-react-app"
npm install
npm run dev
```

### Lint, Production Build & Preview
```powershell
npm run lint
npm run build
npm run preview
```

### Deploy to Vercel
- **🌐 Live Production URL:** [https://closh-streetwear-store.vercel.app/](https://closh-streetwear-store.vercel.app/)
- Set **Root Directory** to `Day-06-React-JS/my-react-app`
- **Framework Preset:** `Vite` (`npm run build` → `dist`)
- Direct deep-links (`/shop`, `/product/1`, `/cart`, `/about`, `/help`) work out of the box via [`vercel.json`](./vercel.json).

---

## 👩‍💻 Author

**Rutuja Deshmukh** — B.E. (AI & Data Science), MET Bhujbal Knowledge City  
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
