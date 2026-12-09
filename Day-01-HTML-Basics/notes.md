# 📝 Day 01 Notes — HTML5 Basics

> **Date:** 9 December 2026  
> **Program:** Full Stack Development Training 2026 (MET Bhujbal Knowledge City — Dept. of AI & DS)  
> **Topic:** HTML5 Fundamentals, Text, Links, Lists, Media, Tables, Forms, Semantic Layout & Modern Attributes

---

## 📑 Table of Contents

1. [What is HTML?](#1-what-is-html)
2. [HTML Element Anatomy & Void Elements](#2-html-element-anatomy--void-elements)
3. [HTML5 Document Skeleton](#3-html5-document-skeleton)
4. [Headings & Text Formatting](#4-headings--text-formatting)
5. [Links & Navigation (`<a>`)](#5-links--navigation-a)
6. [Images & Multimedia (`<img>`, `<audio>`, `<video>`, `<iframe>`)](#6-images--multimedia-img-audio-video-iframe)
7. [Lists (`<ul>`, `<ol>`, `<dl>`)](#7-lists-ul-ol-dl)
8. [Tables (`<table>`)](#8-tables-table)
9. [Forms & Input Validation (`<form>`)](#9-forms--input-validation-form)
10. [Semantic HTML5 Layout Tags](#10-semantic-html5-layout-tags)
11. [Interactive & Modern HTML5 Elements](#11-interactive--modern-html5-elements)
12. [Block vs. Inline Elements](#12-block-vs-inline-elements)
13. [Best Practices & Quick Revision Checklist](#13-best-practices--quick-revision-checklist)

---

## 1. What is HTML?

**HTML (HyperText Markup Language)** is the standard markup language used to define the **structure and meaning** of web pages.

- **HyperText:** Text that links to other documents or sections via hyperlinks (`<a>`).
- **Markup:** Tags wrapped in angle brackets (`<tag>`) that tell the browser what each piece of content represents (a heading, paragraph, list, table, form, etc.).
- **Role in Full Stack:**
  - **HTML5** → Structure & content
  - **CSS3** → Styling & layout *(Day 02)*
  - **JavaScript** → Interactivity & logic *(Day 03)*

When a browser loads an `.html` file, it parses the markup into the **DOM (Document Object Model)**—a tree of elements that CSS styles and JavaScript manipulates.

---

## 2. HTML Element Anatomy & Void Elements

A standard HTML element consists of an **opening tag**, **attributes**, **content**, and a **closing tag**:

```html
<a href="https://example.com" target="_blank">Visit Site</a>
▲  ▲                          ▲               ▲          ▲
│  └─ attribute="value"       │               └─ content └─ closing tag
└─ opening tag                └─ attribute
```

### Void (Self-Closing) Elements
Some elements do not wrap inner text and have **no closing tag**:

| Element | Purpose |
|---|---|
| `<meta>` | Page metadata inside `<head>` |
| `<link>` | Links external resources (stylesheets, fonts) |
| `<br>` | Line break |
| `<hr>` | Thematic horizontal rule |
| `<img>` | Embeds an image |
| `<input>` | Form input control |
| `<source>` | Media source inside `<audio>` / `<video>` |

---

## 3. HTML5 Document Skeleton

Every HTML5 page starts with this standard structure (see [`examples/index.html`](./examples/index.html) and [`exercises/index.html`](./exercises/index.html)):

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Short summary for search engines">
  <title>Page Title</title>
</head>
<body>
  <!-- Visible content goes here -->
</body>
</html>
```

| Part | Purpose |
|---|---|
| `<!DOCTYPE html>` | Tells the browser to render the document in **HTML5 standards mode** |
| `<html lang="en">` | Root element; `lang="en"` helps screen readers and search engines |
| `<head>` | Container for metadata, title, fonts, and CSS links (not displayed directly) |
| `<meta charset="UTF-8">` | Supports all Unicode characters and symbols |
| `<meta name="viewport" ...>` | Makes the page scale properly on mobile and tablet screens |
| `<title>` | Text shown in the browser tab and bookmarks |
| `<body>` | Holds all visible content rendered on the page |

---

## 4. Headings & Text Formatting

### Headings (`<h1>` to `<h6>`)
HTML provides six levels of headings (`<h1>` is the most important, `<h6>` is the least):

```html
<h1>Main Page Title</h1>
<h2>Section Heading</h2>
<h3>Sub-section</h3>
<h4>Minor Heading</h4>
<h5>Small Heading</h5>
<h6>Page Note</h6>
```

> **Tip:** Use headings for **document hierarchy** (usually one `<h1>` per page), not just to make text look big.

### Paragraphs & Line Breaks
- `<p>...</p>` — Defines a paragraph block with spacing above and below.
- `<br>` — Inserts a single line break (e.g., inside an address).
- `<hr>` — Inserts a thematic break / horizontal divider between sections.

### Semantic vs. Presentational Formatting

| Tag | Meaning / Effect | Type |
|---|---|---|
| `<strong>` | Important text (bold by default, read with emphasis by screen readers) | Semantic |
| `<b>` | Visually bold text without extra importance | Presentational |
| `<em>` | Emphasized text (italic by default) | Semantic |
| `<i>` | Visually italic text (e.g., technical terms, alternate voice) | Presentational |
| `<mark>` | Highlighted / marked reference text | Semantic |
| `<u>` | Underlined text | Presentational |
| `<small>` | Fine print / side comments | Semantic |
| `<sub>` | Subscript (e.g., `H<sub>2</sub>O` → H₂O) | Inline |
| `<sup>` | Superscript (e.g., `10<sup>2</sup>` → 10²) | Inline |
| `<blockquote cite="...">` | Extended quotation from another source | Semantic |
| `<pre>` | Preformatted text that preserves spaces and line breaks | Block |
| `<code>` | Inline code snippet (e.g., `<code>console.log("Hello")</code>`) | Semantic |
| `<abbr title="...">` | Abbreviation with full form tooltip on hover (e.g., `CGPA`) | Semantic |

---

## 5. Links & Navigation (`<a>`)

The anchor tag `<a>` creates hyperlinks using the `href` attribute:

```html
<!-- External link (opens safely in a new tab) -->
<a href="https://www.w3schools.com/html/" target="_blank" rel="noopener noreferrer">
  W3Schools HTML Tutorial
</a>

<!-- Internal section jump link (matches an element's id="...") -->
<a href="#contact">Jump to Contact</a>

<!-- Email link -->
<a href="mailto:rutujadeshmukh@gmail.com">Send Email</a>
```

- `target="_blank"` opens the link in a new browser tab.
- `rel="noopener noreferrer"` prevents the new tab from accessing `window.opener` (important security best practice).
- **Relative vs. Absolute paths:**
  - Absolute: `https://github.com/RutujaDeshmukh29`
  - Relative: `profile.png`, `assets/audio%20(2).mp3`, `#about`

---

## 6. Images & Multimedia (`<img>`, `<audio>`, `<video>`, `<iframe>`)

### Images (`<img>`)
```html
<img src="profile.png" alt="Placeholder image for Rutuja's profile" width="400" height="400">
```
- `src`: Path or URL to the image (can also be an inline SVG Data URI like in [`exercises/index.html`](./exercises/index.html)).
- `alt`: Alternative text shown if the image fails to load and read by screen readers (**always include `alt`**).
- `width` / `height`: Helps the browser reserve layout space before the image loads.

### Figures (`<figure>` & `<figcaption>`)
Groups self-contained content (like an image, diagram, or quote) with a caption (used in [`exercises/index.html`](./exercises/index.html) for teacher review cards):

```html
<figure>
  <blockquote>
    <p>John doe was a brilliant student; always stood out with his assignments.</p>
  </blockquote>
  <figcaption>Jane Doe<br>Assistant Professor</figcaption>
</figure>
```

### Audio (`<audio>`) & Video (`<video>`)
Practiced in [`examples/main.html`](./examples/main.html) and the Day 01 mini-project:

```html
<audio controls loop muted preload="metadata">
  <source src="assets/audio%20(2).mp3" type="audio/mpeg">
  Your browser does not support the audio element.
</audio>

<video width="640" height="360" controls poster="thumbnail.jpg">
  <source src="assets/Multi-Agent%20System%20demo%20video.mp4" type="video/mp4">
  Your browser does not support the video element.
</video>
```

| Attribute | Effect |
|---|---|
| `controls` | Displays play/pause, seek bar, and volume controls |
| `loop` | Replays media automatically when finished |
| `muted` | Starts muted (required by browsers for autoplay) |
| `preload="metadata"` | Loads duration/dimensions without downloading the full file upfront |
| `poster` | Thumbnail image displayed before video playback |

### Embedded Frames (`<iframe>`)
Used to embed external pages or YouTube videos inside a page:

```html
<iframe width="560" height="315"
  src="https://www.youtube.com/embed/CLn76c8ESq4"
  title="YouTube video player"
  allowfullscreen>
</iframe>
```

---

## 7. Lists (`<ul>`, `<ol>`, `<dl>`)

HTML supports three kinds of lists (all three practiced in [`examples/index.html`](./examples/index.html) and [`examples/main.html`](./examples/main.html)):

```html
<!-- 1. Unordered List (bullets) -->
<ul>
  <li>Web development</li>
  <li>Programming</li>
</ul>

<!-- 2. Ordered List (numbered) -->
<ol>
  <li>Learn HTML</li>
  <li>Learn CSS</li>
</ol>

<!-- 3. Description List (term + description pairs) -->
<dl>
  <dt>HTML</dt>
  <dd>Creates the structure of a web page.</dd>
  <dt>CSS</dt>
  <dd>Styles and formats a web page.</dd>
</dl>
```

---

## 8. Tables (`<table>`)

Tables organize structured 2D data into rows and columns:

```html
<table>
  <caption>My Course Details</caption>
  <thead>
    <tr>
      <th scope="col">Subject</th>
      <th scope="col">Level</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML</td>
      <td>Beginner</td>
      <td>Learning</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="3">End of course details</td>
    </tr>
  </tfoot>
</table>
```

| Tag / Attribute | Role |
|---|---|
| `<caption>` | Accessible title describing the table |
| `<thead>`, `<tbody>`, `<tfoot>` | Groups header, body, and summary footer rows |
| `<tr>` | Table row |
| `<th scope="col">` | Header cell; `scope="col"` or `scope="row"` improves accessibility |
| `<td>` | Standard data cell |
| `colspan="N"` | Merges `N` columns horizontally |
| `rowspan="N"` | Merges `N` rows vertically (demonstrated in the Day 01 mini-project matrix) |

---

## 9. Forms & Input Validation (`<form>`)

Forms collect user input and send it to a backend server (or JavaScript handler). Practiced extensively in [`examples/forms.html`](./examples/forms.html), [`examples/index.html`](./examples/index.html), [`exercises/index.html`](./exercises/index.html), and the Day 01 mini-project.

### Core Form Structure

```html
<form action="/submit" method="post" autocomplete="on">
  <fieldset>
    <legend>Personal Details</legend>

    <label for="name">Full Name:</label>
    <input type="text" id="name" name="name" placeholder="Enter your name" minlength="3" maxlength="30" required>

    <button type="submit">Submit Form</button>
    <button type="reset">Reset Form</button>
  </fieldset>
</form>
```

- `action`: Destination URL where form data is sent (`#` for same-page testing).
- `method`: HTTP method — `get` (appends data to URL, for searches) or `post` (sends data in request body, for sensitive/large data).
- `autocomplete="on"`: Lets the browser suggest previously entered values.
- `novalidate`: Disables the browser's default popup validation bubbles when using custom JS/CSS validation.
- `<fieldset>` & `<legend>`: Groups related fields together with a caption.
- `<label for="id">`: Connects a clickable text label to an input's `id` (essential for accessibility).
- `name`: Key sent to the server when the form is submitted (inputs without `name` are not submitted).

### Common `<input>` Types

| `type` | Use Case |
|---|---|
| `text` | Single-line plain text |
| `password` | Masked text input |
| `email` | Email address with built-in format validation |
| `tel` | Telephone number (often paired with `pattern`) |
| `url` | Web URL (`https://...`) |
| `search` | Search box |
| `number` | Numeric input (`min`, `max`, `step`) |
| `date`, `time`, `month`, `datetime-local` | Date and time pickers |
| `radio` | Choose **one** option from a group sharing the same `name` |
| `checkbox` | Choose **zero, one, or many** options |
| `range` | Slider control (`min`, `max`, `step`, `value`) |
| `color` | Native color picker returning hex values (e.g., `#0000ff`) |
| `file` | File upload (`accept="image/png, image/jpeg"`) |
| `hidden` | Stores metadata submitted with the form without showing on screen |

### Dropdowns, Datalists, Textareas & Buttons

- **`<select>` + `<optgroup>` + `<option>`:** Fixed dropdown list with optional grouped categories.
- **`<input list="id">` + `<datalist id="id">`:** Text box with autocomplete suggestions while still allowing custom input.
- **`<textarea rows="4" cols="40">`:** Multi-line text input (e.g., address or message).
- **`<button type="submit|reset|button">`:** Preferred over `<input type="submit">` because `<button>` can contain rich HTML/icons.

### Native HTML5 Validation & Constraint Attributes

| Attribute | Purpose |
|---|---|
| `required` | Field cannot be submitted empty |
| `minlength` / `maxlength` | Minimum / maximum character count |
| `min` / `max` / `step` | Allowed numeric or date bounds and increments |
| `pattern` | Regular expression the value must match (e.g., `[0-9]{10}` for a 10-digit phone number) |
| `placeholder` | Hint text shown inside an empty field |
| `readonly` | User cannot edit, **value is still submitted** with the form |
| `disabled` | User cannot interact, **value is NOT submitted** |
| `checked` | Pre-selects a radio button or checkbox |
| `accept` | Restricts allowed file MIME types/extensions on `type="file"` |

> **CSS Bonus:** Browsers automatically apply `:valid` and `:invalid` pseudo-classes based on these attributes—no JavaScript required for basic visual feedback!

---

## 10. Semantic HTML5 Layout Tags

Semantic elements clearly describe their role to both developers and assistive technologies (like screen readers), replacing generic `<div>` soup:

```text
+----------------------------------------------------+
| <header>  (Logo, site title, <nav> links)          |
+----------------------------------+-----------------+
| <main>                           | <aside>         |
|  ├── <section> (Hero / About)    | (Sidebar info)  |
|  ├── <section> (<article> cards) |                 |
|  └── <section> (Contact form)    |                 |
+----------------------------------+-----------------+
| <footer>  (Copyright, <address>, contact links)    |
+----------------------------------------------------+
```

| Tag | Meaning |
|---|---|
| `<header>` | Introductory content or site/section header |
| `<nav>` | Major navigation link group |
| `<main>` | Dominant, unique content of the `<body>` (one per page) |
| `<section>` | Thematic grouping of content, usually with a heading |
| `<article>` | Self-contained, independently reusable content (blog post, card) |
| `<aside>` | Tangentially related content (sidebar, callout) |
| `<footer>` | Footer for the page or nearest section |
| `<address>` | Contact information for the author/owner |
| `<time datetime="YYYY-MM-DD">` | Machine-readable date/time alongside human-readable text |

---

## 11. Interactive & Modern HTML5 Elements

Covered in [`examples/main.html`](./examples/main.html) and explored in depth in [`mini-project-day-1`](./mini-project-day-1/Mission%20Control%20%26%20Bio-Telemetry%20Hub/index.html):

| Element / Attribute | Purpose | Example |
|---|---|---|
| `<details>` & `<summary>` | Zero-JS native collapsible accordion (`open` makes it expanded by default) | `<details open><summary>Title</summary>...</details>` |
| `<progress>` | Shows completion progress of a task | `<progress value="70" max="100">70%</progress>` |
| `<meter>` | Scalar measurement within a known range (`low`, `high`, `optimum`) | `<meter min="0" max="100" low="30" high="80" optimum="90" value="75">` |
| `<output for="...">` | Displays the result of a calculation or control (e.g., range slider value) | `<output for="thrusterRange">75%</output>` |
| `<dialog>` | Native modal/popup opened with `dialog.showModal()` and closed with `<form method="dialog">` or `ESC` | `<dialog id="modal">...</dialog>` |
| `contenteditable="true"` | Makes any element editable directly in the browser | `<div contenteditable="true" spellcheck="true" dir="auto">` |
| `data-*` | Stores custom attributes readable in JS via `element.dataset` | `<tr data-status="online" data-latency="11ms">` |

---

## 12. Block vs. Inline Elements

| Feature | Block Elements | Inline Elements |
|---|---|---|
| **Layout behavior** | Always starts on a new line; takes full available width | Flows within the same line; takes only content width |
| **Width / Height** | Respects CSS `width`, `height`, top/bottom `margin` | Ignores `width`/`height` unless changed with `display` |
| **Examples** | `<div>`, `<p>`, `<h1>`–`<h6>`, `<section>`, `<ul>`, `<table>`, `<form>` | `<span>`, `<a>`, `<strong>`, `<em>`, `<code>`, `<img>`, `<label>`, `<input>` |

---

## 13. Best Practices & Quick Revision Checklist

- Always start with `<!DOCTYPE html>` and set `lang="en"` on `<html>`.
- Include `<meta charset="UTF-8">` and `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
- Prefer **semantic tags** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) over generic `<div>` tags.
- Always add meaningful `alt` text to `<img>` tags.
- Pair every form input with a `<label for="...">` matching the input's `id`, and give inputs a `name` attribute.
- Use `rel="noopener noreferrer"` whenever using `target="_blank"` on external links.
- Use `<table>` only for tabular data (with `<thead>`, `<tbody>`, `<th scope="...">`), never for page layout (layout belongs to CSS Flexbox/Grid on Day 02).

---

[⬅️ Back to Day 01 README](./README.md) • [🏠 Training Home](../README.md)
