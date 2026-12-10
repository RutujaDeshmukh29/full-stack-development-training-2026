# 📝 Day 02 Notes — CSS3 & Responsive Web Designing

> **Date:** 10 December 2026  
> **Program:** Full Stack Development Training 2026 (MET Bhujbal Knowledge City — Dept. of AI & DS)  
> **Topic:** Types of CSS, Selectors, Cascade & Specificity, Inheritance, Colors, Typography & Units, Box Model, Flexbox, CSS Grid & Responsive Design

---

## 📑 Table of Contents

1. [Types of CSS (Inline, Internal, External)](#1-types-of-css-inline-internal-external)
2. [CSS Selectors](#2-css-selectors)
   - [Class Task: `class` vs `id` in HTML](#class-task-difference-between-class-and-id-in-html)
3. [CSS Cascade & Specificity](#3-css-cascade--specificity)
4. [CSS Inheritance](#4-css-inheritance)
5. [CSS Colors](#5-css-colors)
6. [Typography & CSS Units](#6-typography--css-units)
7. [CSS Box Model](#7-css-box-model)
8. [CSS `display`: Flexbox & Grid](#8-css-display-flexbox--grid)
9. [Important Flexbox Properties](#9-important-flexbox-properties)
10. [Responsive Web Design & Media Queries](#10-responsive-web-design--media-queries)
11. [Quick Revision Checklist](#11-quick-revision-checklist)

---

## 1. Types of CSS (Inline, Internal, External)

**CSS (Cascading Style Sheets)** controls the visual presentation, layout, colors, spacing, and responsiveness of HTML documents.

A CSS rule consists of a **selector** and a **declaration block** (`property: value;`):

```css
p {
  color: blue;
  font-size: 16px;
}
```

There are **three ways** to add CSS to an HTML page (all three are demonstrated in [`examples/task1/index.html`](./examples/task1/index.html)):

### 1. Inline CSS
Written directly inside an HTML element's `style` attribute.

```html
<p style="color: #4a8f6a;">html only with proper layout, no styling</p>
```
- **Pros:** Quick for a single one-off override; highest priority among normal CSS rules.
- **Cons:** Mixes structure with styling, cannot be reused across elements or pages, hard to maintain.

### 2. Internal CSS
Placed inside a `<style>` tag within the `<head>` section of an HTML file.

```html
<head>
  <style>
    .hero h1 {
      font-size: 58px;
    }
  </style>
</head>
```
- **Pros:** Styles a single HTML page in one place without extra files.
- **Cons:** Not shared across multiple pages.

### 3. External CSS *(Recommended)*
Written in a separate `.css` file and linked inside `<head>` using `<link>`:

```html
<head>
  <link rel="stylesheet" href="./style.css">
</head>
```
- **Pros:** Clean separation of HTML and CSS, reusable across multiple pages, cached by browsers, easy to maintain.

| Comparison | Inline CSS | Internal CSS | External CSS |
|---|---|---|---|
| **Where written** | `style="..."` attribute | `<style>` in `<head>` | Separate `.css` file |
| **Scope** | Single element | Single HTML page | Entire website (many pages) |
| **Reusability** | None | Low | High (best practice) |

---

## 2. CSS Selectors

Selectors target which HTML elements a CSS rule applies to.

| Selector | Syntax | Matches | Example |
|---|---|---|---|
| **Element (Type)** | `tag` | All elements of that tag | `p { color: red; }` |
| **Class** | `.name` | All elements with `class="name"` | `.hero { text-align: center; }` |
| **ID** | `#name` | The unique element with `id="name"` | `#message { color: green; }` |
| **Universal** | `*` | Every element on the page | `* { box-sizing: border-box; }` |
| **Grouping** | `A, B, C` | Elements matching any listed selector | `h1, h2, h3 { font-family: "Patrick Hand"; }` |
| **Descendant** | `A B` | Any `B` nested anywhere inside `A` | `nav a { text-decoration: none; }` |
| **Child** | `A > B` | Direct child `B` directly inside `A` | `.info > section { padding: 24px; }` |
| **Hover (Pseudo-class)** | `selector:hover` | Element while the mouse pointer is over it | `a:hover { text-decoration: underline; }` |

```css
/* Universal selector */
* {
  box-sizing: border-box;
}

/* Grouping selector */
h1, h2, h3 {
  font-weight: normal;
}

/* Descendant selector */
ul li a {
  text-decoration: none;
  color: black;
}

/* Hover pseudo-class */
button:hover {
  background-color: #094db3;
}
```

### Class Task: Difference Between `class` and `id` in HTML

> **Question:** *What is the difference between `class` and `id` in HTML, which one do we prefer most, and how many times can we call each?*

| Feature | `class` | `id` |
|---|---|---|
| **CSS Selector Prefix** | Dot (`.`) → `.btn` | Hash (`#`) → `#header` |
| **Uniqueness / How many times called** | Can be used on **many elements** across a page | Must be **unique** — used on **only 1 element** per page |
| **Multiple values per element?** | **Yes** — an element can have multiple space-separated classes (`class="btn btn-primary"`) | **No** — an element can have **only 1** `id` |
| **CSS Specificity** | Lower (`0, 0, 1, 0`) — easy to override cleanly | Higher (`0, 1, 0, 0`) — harder to override |
| **Primary Use** | Reusable styling & layout components | Unique page anchors (`href="#contact"`), `<label for="id">`, JavaScript `getElementById()` |

**Which one do we prefer most for CSS?**
- We **prefer `class` most** for CSS styling because classes are **reusable**, keep **specificity low and predictable**, and let us combine multiple utility/component styles on one element (`class="card pillar-card"`).
- Reserve `id` for unique landmarks/anchors (`#about`, `#contact`), form `<label for="...">` links, and JavaScript hooks.

---

## 3. CSS Cascade & Specificity

### The Cascade
When multiple CSS rules target the same element and property, the browser decides which value wins using three steps in order:
1. **Importance & Origin:** `!important` overrides normal declarations (use sparingly; avoid in regular styling).
2. **Specificity:** More specific selectors beat less specific selectors.
3. **Source Order (Order of Appearance):** If two rules have equal specificity, the **last rule declared wins** (e.g., an internal `<style>` placed *after* `<link rel="stylesheet">` overrides rules of equal specificity from the external file).

### Specificity Hierarchy (Highest → Lowest)

| Priority | Selector Type | Weight | Example |
|---|---|---|---|
| **1 (Highest)** | Inline styles | `(1, 0, 0, 0)` | `<p style="color: orange;">` |
| **2** | ID selectors | `(0, 1, 0, 0)` | `#message` |
| **3** | Class, attribute, & pseudo-class selectors | `(0, 0, 1, 0)` | `.text`, `[type="radio"]`, `:hover` |
| **4** | Element (type) & pseudo-element selectors | `(0, 0, 0, 1)` | `p`, `h1`, `::before` |
| **5 (Lowest)** | Universal selector & combinators | `(0, 0, 0, 0)` | `*`, `>`, `+` |

**Example from [`examples/task1/sample.html`](./examples/task1/sample.html):**

```html
<style>
  p { color: red; }          /* Specificity: 0,0,0,1 */
  .text { color: blue; }     /* Specificity: 0,0,1,0 */
  #message { color: green; } /* Specificity: 0,1,0,0 -> WINS! */
</style>

<p id="message" class="text">Hello, World!</p>
```
Even if `#message` were written *before* `p`, **green** still wins because an ID selector (`0,1,0,0`) has higher specificity than both class (`0,0,1,0`) and element (`0,0,0,1`).

---

## 4. CSS Inheritance

**Inheritance** means certain CSS properties set on a **parent** element are automatically passed down to its **child** elements unless overridden.

| Inherited by Default | NOT Inherited by Default |
|---|---|
| `color` | `margin` |
| `font-family` | `padding` |
| `font-size` | `border` |
| `font-weight` | `background` / `background-color` |
| `line-height` | `width` / `height` |
| `text-align` | `display` / `position` |

```css
body {
  font-family: Arial, Helvetica, sans-serif;
  color: #222;
}
/* All headings and paragraphs inside body automatically inherit font-family and color! */
```

**Explicit Inheritance Keywords:**
- `inherit` — Forces a property to take the parent's value (e.g., `font: inherit;` on `<button>` or `<input>` because form elements do not inherit font by default).
- `initial` — Resets the property to the CSS specification's default value.
- `unset` — Acts as `inherit` if the property normally inherits, otherwise `initial`.

---

## 5. CSS Colors

CSS supports several ways to define colors:

| Method | Syntax Example | Notes |
|---|---|---|
| **Named Colors** | `color: black;`, `background: white;` | 140+ built-in keyword names |
| **HEX (Hexadecimal)** | `#0b5ed7`, `#333` (shorthand for `#333333`) | `#RRGGBB` — base-16 red, green, blue values (`00`–`ff`) |
| **HEX with Alpha** | `#0b5ed7cc` | `#RRGGBBAA` (last 2 digits control transparency) |
| **RGB** | `rgb(11, 94, 215)` | Red, Green, Blue channels (`0`–`255`) |
| **RGBA** | `rgba(139, 92, 246, 0.28)` | Adds `alpha` opacity (`0.0` transparent → `1.0` opaque) |
| **HSL** | `hsl(216, 90%, 44%)` | Hue (`0`–`360°`), Saturation (`%`), Lightness (`%`) |
| **HSLA** | `hsla(216, 90%, 44%, 0.8)` | HSL with alpha transparency |
| **CSS Variables (`:root`)** | `--accent-primary: #8b5cf6;` → `color: var(--accent-primary);` | Reusable theme tokens (used in [`examples/task3/styles.css`](./examples/task3/styles.css)) |

---

## 6. Typography & CSS Units

### Common Typography Properties

| Property | Purpose | Example |
|---|---|---|
| `font-family` | Font stack with fallbacks | `font-family: Arial, Helvetica, sans-serif;` |
| `font-size` | Text size | `font-size: 16px;` or `clamp(1.5rem, 3vw, 2.15rem)` |
| `font-weight` | Boldness (`normal`, `bold`, `400`–`700`) | `font-weight: 600;` |
| `line-height` | Vertical spacing between lines | `line-height: 1.6;` |
| `letter-spacing` | Horizontal spacing between characters | `letter-spacing: 0.08em;` |
| `text-align` | Horizontal alignment (`left`, `center`, `right`) | `text-align: center;` |
| `text-decoration` | Underline / remove link underline | `text-decoration: none;` |
| `text-transform` | `uppercase`, `lowercase`, `capitalize` | `text-transform: uppercase;` |

### CSS Units (Absolute vs. Relative)

| Unit | Type | Relative To | Common Use |
|---|---|---|---|
| `px` | Absolute | 1 screen pixel | Borders, icons, fixed small spacing |
| `%` | Relative | Parent element's dimension | Fluid widths (`width: 100%;`) |
| `em` | Relative | Element's (or parent's) `font-size` | Padding/spacing scaling with local text |
| `rem` | Relative | Root `<html>` `font-size` (default `16px`) | Consistent typography & spacing (`1.5rem` = `24px`) |
| `vw` / `vh` | Relative | `1%` of viewport width / height | Full-height heroes (`min-height: 100vh;`), fluid type |
| `fr` | Grid unit | Fraction of available Grid space | `grid-template-columns: 1fr 1.3fr 1.2fr;` |

> **Tip:** `clamp(min, preferred, max)` creates fluid responsive font sizes without extra media queries (e.g., `font-size: clamp(1.85rem, 4vw, 2.85rem);`).

---

## 7. CSS Box Model

Every HTML element is treated as a rectangular box made of **four layers** from inside out:

```text
+---------------------------------------------------+
|                     MARGIN                        |  ← Outer space outside border
|  +---------------------------------------------+  |
|  |                  BORDER                     |  |  ← Visible line around padding
|  |  +---------------------------------------+  |  |
|  |  |               PADDING                 |  |  |  ← Inner space around content
|  |  |  +---------------------------------+  |  |  |
|  |  |  |            CONTENT              |  |  |  |  ← Text, image, or child elements
|  |  |  +---------------------------------+  |  |  |
|  |  +---------------------------------------+  |  |
|  +---------------------------------------------+  |
+---------------------------------------------------+
```

### `box-sizing: content-box` vs. `border-box`

- **`content-box` (default):** `width` applies *only* to Content. Adding `padding` and `border` makes the element wider than `width`.
- **`border-box` (recommended):** `width` includes **Content + Padding + Border**, making layouts predictable.

```css
* {
  box-sizing: border-box;
}
```

### Margin & Padding Shorthand
- `padding: 20px;` → all 4 sides
- `padding: 12px 24px;` → top/bottom `12px`, left/right `24px`
- `padding: 10px 20px 30px 40px;` → top, right, bottom, left (clockwise)
- `margin: 0 auto;` → centers a block element horizontally when it has a `width` or `max-width`

---

## 8. CSS `display`: Flexbox & Grid

### Common `display` Values

| Value | Behavior |
|---|---|
| `block` | Starts on a new line; takes full width (`<div>`, `<p>`, `<section>`) |
| `inline` | Flows in the same line; `width`/`height` ignored (`<span>`, `<a>`) |
| `inline-block` | Flows inline, **but** respects `width`, `height`, and vertical `padding`/`margin` |
| `none` | Completely hides the element and removes its space from layout |
| `flex` | Turns container into a **1D** Flexbox layout (row or column) |
| `grid` | Turns container into a **2D** Grid layout (rows and columns together) |

### Flexbox vs. CSS Grid

| Feature | Flexbox (`display: flex`) | CSS Grid (`display: grid`) |
|---|---|---|
| **Dimension** | **1-Dimensional** (one axis: row *or* column) | **2-Dimensional** (rows *and* columns at once) |
| **Best for** | Navbars, button groups, centering items, card rows | Page layouts, multi-column sections, dashboards, galleries |
| **Example in Day 02** | `nav` & `.about` in [`task2`](./examples/task2/style.css); `.navbar` & footer in [`exercises`](./exercises/styles.css) | `.info` (`1fr 1.3fr 1.2fr`) & `.review-grid` (`repeat(3, 1fr)`) in [`task1`](./examples/task1/style.css) |

**Basic CSS Grid Snippet:**
```css
.review-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  gap: 28px;
}
```

---

## 9. Important Flexbox Properties

When you set `display: flex;` on a parent **container**, you get a **Main Axis** (horizontal by default) and a **Cross Axis** (vertical by default).

### Flex Container (Parent) Properties

| Property | Common Values | Effect |
|---|---|---|
| `display` | `flex` | Enables Flexbox on the container |
| `flex-direction` | `row` (default), `column`, `row-reverse`, `column-reverse` | Sets the direction of the Main Axis |
| `justify-content` | `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly` | Aligns items along the **Main Axis** |
| `align-items` | `stretch` (default), `flex-start`, `center`, `flex-end`, `baseline` | Aligns items along the **Cross Axis** |
| `flex-wrap` | `nowrap` (default), `wrap` | Allows items to wrap onto multiple lines when space runs out |
| `gap` | `20px`, `1rem` | Clean spacing between flex items without extra margins |
| `align-content` | `flex-start`, `center`, `space-between` | Aligns wrapped lines (only applies when `flex-wrap: wrap` has multiple lines) |

### Flex Item (Child) Properties

| Property | Purpose | Example |
|---|---|---|
| `flex-grow` | How much an item grows to fill extra space | `flex-grow: 1;` |
| `flex-shrink` | How much an item shrinks when space is tight (`0` prevents shrinking) | `flex-shrink: 0;` |
| `flex-basis` | Initial size before growing/shrinking | `flex-basis: 250px;` |
| `flex` | Shorthand for `flex-grow flex-shrink flex-basis` | `flex: 1;` (equal-width columns) |
| `align-self` | Overrides container's `align-items` for a single child | `align-self: flex-end;` |
| `order` | Changes visual order without editing HTML (default `0`) | `order: -1;` |

**Classic Flexbox Navbar & Centering Pattern:**
```css
/* Navbar: logo on left, links on right, vertically centered */
nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

/* Perfect center on both axes */
.hero {
  min-height: 320px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
```

---

## 10. Responsive Web Design & Media Queries

**Responsive Web Design (RWD)** ensures a webpage looks clean and readable across desktops, tablets, and mobile phones.

### Key Building Blocks
1. **Viewport Meta Tag** in `<head>`:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```
2. **Fluid Media & Containers:**
   ```css
   img {
     max-width: 100%;
     height: auto;
     display: block;
   }
   ```
3. **Media Queries (`@media`):** Apply CSS rules only below or above a screen width breakpoint:
   ```css
   @media (max-width: 768px) {
     .navbar,
     .footer-container {
       flex-direction: column;
     }

     .grid {
       grid-template-columns: 1fr;
     }
   }
   ```

**Typical Breakpoints:**
- `<= 1024px` / `960px` — Tablets / small laptops
- `<= 768px` — Mobile landscape / small tablets
- `<= 560px` / `480px` — Small mobile phones

---

## 11. Quick Revision Checklist

- Use **External CSS** (`<link rel="stylesheet" href="./styles.css">`) for clean separation of concerns.
- Always add `* { box-sizing: border-box; }` and reset `body { margin: 0; }`.
- Prefer **`class` selectors** for styling and reserve **`id`** for unique targets and anchors.
- Remember Specificity order: **Inline > ID > Class / Attribute / Pseudo-class > Element**.
- Use **Flexbox** for 1D rows/columns (navbars, button groups, footers) and **CSS Grid** for 2D multi-column layouts.
- Test every layout on desktop and mobile widths using browser DevTools and `@media` queries.

---

[⬅️ Back to Day 02 README](./README.md) • [🏠 Training Home](../README.md)
