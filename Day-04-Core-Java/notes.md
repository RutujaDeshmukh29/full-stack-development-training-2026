# 📝 Day 04 Notes — JavaScript & Client-Side Interactivity

> **Date:** 12 December 2026  
> **Program:** Full Stack Development Training 2026 (MET Bhujbal Knowledge City — Dept. of AI & DS)  
> **Topic:** JavaScript Setup, Variables (`var`, `let`, `const`), Data Types, Operators, Conditionals, Loops, Functions, Arrays, Objects, DOM Selection & Manipulation, and Student Dashboard CRUD

---

## 📑 Table of Contents

1. [JavaScript Setup (Inline, Internal, External)](#1-javascript-setup-inline-internal-external)
2. [Variables (`var`, `let`, `const`)](#2-variables-var-let-const)
3. [Data Types — How to Use Them](#3-data-types--how-to-use-them)
4. [Operators](#4-operators)
5. [Conditional Statements (`if/else`, `switch`)](#5-conditional-statements-ifelse-switch)
6. [Loops](#6-loops)
7. [Functions (Normal, Parameters, Return Statement)](#7-functions-normal-parameters-return-statement)
8. [Arrays & Array Methods](#8-arrays--array-methods)
9. [Objects & JSON Storage](#9-objects--json-storage)
10. [DOM Selection Methods](#10-dom-selection-methods)
11. [DOM HTML Content Properties & Manipulation](#11-dom-html-content-properties--manipulation)
12. [Student Dashboard Architecture (`exercises/index.html`)](#12-student-dashboard-architecture-exercisesindexhtml)
13. [Useful Links & References](#13-useful-links--references)
14. [Quick Revision Checklist](#14-quick-revision-checklist)

---

## 1. JavaScript Setup (Inline, Internal, External)

**JavaScript (JS)** is the programming language of the browser that turns static HTML & CSS pages into interactive web applications (handling clicks, form validation, calculations, DOM updates, and API calls).

There are **three ways** to include JavaScript in HTML:

### 1. Inline JavaScript
Placed directly inside an HTML event attribute such as `onclick` (see [`examples/inputform.html`](./examples/inputform.html)):

```html
<button type="button" onclick="formsubmit()">Submit</button>
```
- **Use case:** Quick small demos; avoid in larger apps because it mixes HTML structure with JS behavior.

### 2. Internal JavaScript
Placed inside `<script>...</script>` tags in the HTML file, usually right before the closing `</body>` tag so the HTML elements load first (used in [`examples/index.html`](./examples/index.html), [`examples/demo_function.html`](./examples/demo_function.html), and [`exercises/index.html`](./exercises/index.html)):

```html
<body>
  <p id="demo"></p>
  <script>
    console.log("Internal JS running!");
  </script>
</body>
```

### 3. External JavaScript *(Best Practice for Larger Projects)*
Written in a separate `.js` file and linked via `src` (either before `</body>` or inside `<head>` with `defer`):

```html
<script src="./js/main.js" defer></script>
```
- **Pros:** Keeps code modular, reusable across multiple pages, and easier to debug.

---

## 2. Variables (`var`, `let`, `const`)

Variables are named containers for storing data in memory.

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| **Scope** | Function-scoped | Block-scoped (`{ ... }`) | Block-scoped (`{ ... }`) |
| **Can Reassign?** | Yes | Yes | **No** (constant reference) |
| **Can Redeclare in same scope?** | Yes (error-prone) | No | No |
| **Hoisting behavior** | Hoisted as `undefined` | Hoisted in Temporal Dead Zone (TDZ) | Hoisted in TDZ |
| **Recommendation** | Avoid in modern JS | Use when value changes | **Prefer by default** |

```javascript
var oldStyle = 50;       // Function-scoped (legacy)
let count = 5;           // Can be updated later: count++
const schoolName = "MET"; // Fixed binding; cannot reassign schoolName = "..."
```

> **Note:** For `const` objects or arrays (`const students = []`), you cannot reassign the variable (`students = []`), **but** you *can* still modify its contents (`students.push(...)`).

---

## 3. Data Types — How to Use Them

JavaScript is **dynamically typed**—variables hold values of any type, checked with `typeof`.

### Primitive Types (Immutable Single Values)

| Type | Example | `typeof` Result | Typical Use |
|---|---|---|---|
| **String** | `"Rutuja"`, `'HTML'` | `"string"` | Names, messages, roll numbers |
| **Number** | `10`, `3.14` | `"number"` | Marks, age, counts, calculations |
| **Boolean** | `true`, `false` | `"boolean"` | Flags, validation results, conditions |
| **Undefined** | `let x;` | `"undefined"` | Declared variable with no value yet |
| **Null** | `let data = null;` | `"object"` *(JS quirk)* | Intentional "empty" or missing value |
| **BigInt** | `9007199254740993n` | `"bigint"` | Very large integers |
| **Symbol** | `Symbol("id")` | `"symbol"` | Unique object property keys |

### Non-Primitive / Reference Types

| Type | Example | Use |
|---|---|---|
| **Array** | `["HTML", "CSS", "JS"]` | Ordered list of items |
| **Object** | `{ name: "Rutuja", rollNo: "101" }` | Key-value structured record |
| **Function** | `function add(a, b) { return a + b; }` | Reusable logic block |

```javascript
let studentName = "Rutuja"; // String
let marks = 85;             // Number
let isPassed = true;        // Boolean
console.log(typeof studentName, typeof marks, typeof isPassed);
```

---

## 4. Operators

Practiced in [`examples/index.html`](./examples/index.html):

### 1. Arithmetic Operators
`+` (add), `-` (subtract), `*` (multiply), `/` (divide), `%` (modulus / remainder), `**` (exponent)

```javascript
let a = 10, b = 20;
console.log(a + b); // 30
console.log(a % 3); // 1 (remainder)
```

### 2. Assignment Operators
`=`, `+=`, `-=`, `*=`, `/=`, `%=`

```javascript
let x = 10;
x += 5; // 15 (same as x = x + 5)
x -= 3; // 12
x *= 2; // 24
x /= 4; // 6
x %= 3; // 0
```

### 3. Increment & Decrement
`count++` (adds 1) and `count--` (subtracts 1)

### 4. Comparison Operators
| Operator | Meaning | Example |
|---|---|---|
| `==` | Loose equality (converts types — avoid) | `20 == "20"` → `true` |
| `===` | **Strict equality** (checks value **and** type) | `20 === "20"` → `false` |
| `!==` | **Strict inequality** | `20 !== 20` → `false` |
| `>`, `<`, `>=`, `<=` | Greater / less comparisons | `marks >= 40` |

### 5. Logical & Ternary Operators
- `&&` (**AND**): `true` only if **both** sides are `true` (`a > 5 && b < 30`)
- `||` (**OR**): `true` if **at least one** side is `true`
- `!` (**NOT**): flips `true` ↔ `false` (`!(a > b)`)
- **Ternary (`condition ? ifTrue : ifFalse`):**
  ```javascript
  let status = students.length === 0 ? "No student records found." : "No matching students found.";
  ```

---

## 5. Conditional Statements (`if/else`, `switch`)

Conditionals execute different code blocks depending on whether a condition evaluates to `true` or `false`.

### `if` / `else if` / `else`
```javascript
let studentMarks = 35;

if (studentMarks >= 75) {
  console.log("Distinction");
} else if (studentMarks >= 40) {
  console.log("Student has passed");
} else {
  console.log("Student has failed");
}
```

### `switch` Statement
Best for comparing one value or expression against multiple fixed `case` values (always end each branch with `break` to prevent fall-through):

```javascript
// Vowel vs Consonant Checker (from examples/index.html)
let char = "a";
switch (char) {
  case "a":
  case "e":
  case "i":
  case "o":
  case "u":
    console.log("The character is a vowel.");
    break;
  default:
    console.log("The character is a consonant.");
}

// Expression switch: Even / Odd
let num = 7;
switch (num % 2) {
  case 0:
    console.log("The number is even.");
    break;
  case 1:
    console.log("The number is odd.");
    break;
}
```

---

## 6. Loops

Loops repeat a block of code without writing duplicate lines.

| Loop | Best For | Example |
|---|---|---|
| `for` | Fixed number of iterations | `for (let i = 0; i < 5; i++) { console.log(i); }` |
| `while` | Unknown count; checks condition **before** running | `while (i < 5) { i++; }` |
| `do...while` | Always runs **at least once**, then checks condition | `do { i++; } while (i < 5);` |
| `for...of` | Iterating directly over array **values** | `for (let item of skills) { console.log(item); }` |
| `for...in` | Iterating over object **keys** | `for (let key in student) { console.log(key, student[key]); }` |
| `.forEach()` | Running a callback on every array element | `students.forEach(function(student) { ... });` |

- **`break`** exits the loop immediately.
- **`continue`** skips the current iteration and jumps to the next one.

---

## 7. Functions (Normal, Parameters, Return Statement)

Practiced in [`examples/demo_function.html`](./examples/demo_function.html):

### 1. Normal Function (No Parameters)
```javascript
var a = 50;
var b = 50;

function addition() {
  let sum = a + b;
  return sum;
}
let result = addition(); // 100
```

### 2. Function With Parameters
Parameters act as placeholders (`a, b`), while arguments are the actual values passed when calling (`10, 20`):

```javascript
function addp(a, b) {
  let sum = a + b;
  return sum;
}
let resultp = addp(10, 20); // 30
```

### 3. Function With `return` Statement
`return` sends a computed value back to the caller and **stops** function execution:

```javascript
function addr(a, b) {
  return a + b;
}
let resultT = addr(30, 40); // 70
```

### Arrow Function Syntax (ES6 Shorthand)
```javascript
const add = (a, b) => a + b;
```

---

## 8. Arrays & Array Methods

An **Array** stores an ordered list of values (including objects) inside square brackets `[...]`.

```javascript
let skills = ["HTML", "CSS", "Bootstrap", "Java"];
console.log(skills[0]);     // "HTML" (0-based index)
console.log(skills.length); // 4
```

### Essential Array Methods

| Method | Purpose | Used in Day 04? |
|---|---|---|
| `.push(item)` | Adds item(s) to the **end** of the array | `students.push(student)` |
| `.pop()` | Removes and returns the **last** item | Standard stack op |
| `.unshift(item)` / `.shift()` | Adds / removes from the **start** of the array | Queue ops |
| `.includes(val)` | Checks if a string/array contains `val` (`true`/`false`) | Search filter |
| `.forEach(fn)` | Loops over every item (returns `undefined`) | Rendering each student row |
| `.filter(fn)` | Returns a **new array** with items passing the test | Search & `deleteStudent()` |
| `.some(fn)` | Returns `true` if **at least one** item matches | Duplicate roll-no check |
| `.map(fn)` | Transforms each item into a **new array** | Data mapping |
| `.find(fn)` | Returns the **first matching item** | Lookup by ID |
| `.splice(index, count)` | Adds or removes elements at a specific index | In-place edit |

**Examples from [`exercises/index.html`](./exercises/index.html):**

```javascript
// 1. Check duplicate roll number with .some()
let duplicate = students.some(function(student) {
  return student.rollNo.toLowerCase() === rollNo.toLowerCase();
});

// 2. Delete a student by filtering them out with .filter()
students = students.filter(function(student) {
  return student.rollNo !== rollNo;
});
```

---

## 9. Objects & JSON Storage

An **Object** groups related properties as `key: value` pairs inside curly braces `{...}`.

```javascript
// Creating a student object (from exercises/index.html)
let student = {
  name: "Rutuja Deshmukh",
  rollNo: "101",
  mobile: "9876543210"
};

// Accessing properties
console.log(student.name);      // Dot notation
console.log(student["rollNo"]); // Bracket notation
```

### Saving Objects/Arrays in `localStorage`
`localStorage` only stores **strings**, so we convert arrays/objects with `JSON`:

```javascript
// Save array of objects -> JSON string
localStorage.setItem("students", JSON.stringify(students));

// Load JSON string -> JavaScript array (fallback to [] if empty)
let students = JSON.parse(localStorage.getItem("students")) || [];
```

---

## 10. DOM Selection Methods

The **DOM (Document Object Model)** is the browser's live tree representation of every HTML element on the page. JavaScript uses `document` methods to grab elements:

| Method | Selects | Returns |
|---|---|---|
| `document.getElementById("id")` | Element with matching `id` | Single element (or `null`) |
| `document.querySelector("css")` | **First** element matching any CSS selector (`#id`, `.class`, `tag`) | Single element (or `null`) |
| `document.querySelectorAll("css")` | **All** elements matching CSS selector | `NodeList` (supports `.forEach()`) |
| `document.getElementsByClassName("cls")` | Elements with matching class | Live `HTMLCollection` |
| `document.getElementsByTagName("tag")` | Elements with matching tag name | Live `HTMLCollection` |

```javascript
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentlist");
const searchInput = document.getElementById("search");
```

---

## 11. DOM HTML Content Properties & Manipulation

Once an element is selected, you can read or update its content, value, attributes, and structure:

### Reading & Updating Content

| Property | Reads / Sets | When to Use |
|---|---|---|
| `element.innerHTML` | HTML markup **plus** text inside the element | Inserting formatted HTML (e.g., icons inside buttons) |
| `element.textContent` | Plain text only (ignores HTML tags; **XSS-safe**) | Displaying user-entered text like names and roll numbers |
| `element.innerText` | Visible rendered text (respects CSS `display: none`) | Reading visible text |
| `inputElement.value` | Current text inside `<input>`, `<select>`, `<textarea>` | Reading/clearing form inputs |

> **Security Tip:** Use `.textContent` (not `.innerHTML`) when displaying user input so typed `<script>` tags are rendered safely as plain text rather than executed!

### Creating Elements & Handling Events

```javascript
// Create a button dynamically and attach a click event
let newRow = studentList.insertRow();
newRow.insertCell(0).textContent = student.rollNo;

let actionCell = newRow.insertCell(3);
let deleteButton = document.createElement("button");
deleteButton.className = "btn btn-danger btn-sm";
deleteButton.innerHTML = '<i class="bi bi-trash"></i> Delete';

deleteButton.addEventListener("click", function() {
  deleteStudent(student.rollNo);
});

actionCell.appendChild(deleteButton);
```

---

## 12. Student Dashboard Architecture (`exercises/index.html`)

The Day 04 **EduManage Student Dashboard** combines every concept from today into a complete client-side CRUD flow:

```text
  [ #studentForm submit ]
           │
           ▼
  Read & .trim() inputs (#name, #rollno, #mobile)
           │
           ▼
  Validate: non-empty + name regex + 10-digit mobile + .some() duplicate check
           │
           ▼
  Create { name, rollNo, mobile } object ──► students.push(student)
           │
           ▼
  saveStudents() ──► localStorage.setItem("students", JSON.stringify(students))
           │
           ▼
  displayStudents() ──► .filter() by #search ──► .forEach() insertRow() + Delete button
```

**Key Functions in [`exercises/index.html`](./exercises/index.html):**
- `saveStudents()` — Serializes `students` to `localStorage`.
- `addStudent(event)` — Calls `event.preventDefault()`, validates fields, prevents duplicate roll numbers, pushes a new student object, saves, re-renders, and resets the form.
- `displayStudents()` — Clears `<tbody>`, filters `students` using `#search`, handles empty states, dynamically inserts rows & delete buttons, and updates `#totalStudents` and `#recordCount`.
- `deleteStudent(rollNo)` — Prompts with `confirm()`, removes the matching student via `.filter()`, saves, and re-renders.

---

## 13. Useful Links & References

- **MDN JavaScript Guide:** [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- **MDN `var`, `let`, `const`:** [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- **MDN Expressions & Operators:** [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators)
- **MDN Array Reference:** [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- **MDN Working with Objects:** [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects)
- **MDN DOM Introduction:** [https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)
- **MDN `Window.localStorage`:** [https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **JavaScript.info:** [https://javascript.info/](https://javascript.info/)
- **Bootstrap 5.3 Documentation:** [https://getbootstrap.com/docs/5.3/getting-started/introduction/](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

---

## 14. Quick Revision Checklist

- Prefer `const` by default, `let` when reassigning, and avoid `var`.
- Always use strict equality (`===` and `!==`) instead of `==` / `!=`.
- Remember the difference between `.value` (inputs), `.textContent` (safe plain text), and `.innerHTML` (HTML markup).
- Use `event.preventDefault()` inside form `submit` handlers so the browser doesn't reload the page.
- Serialize arrays/objects with `JSON.stringify()` before saving to `localStorage`, and restore them with `JSON.parse()`.

---

[⬅️ Back to Day 04 README](./README.md) • [🏠 Training Home](../README.md)
