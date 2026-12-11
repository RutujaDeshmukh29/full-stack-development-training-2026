<div align="center">

# 🛡️ CyberAware

### *Think Before You Click. Stay Ahead of Threats.*

**Your Digital World. Your Responsibility.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-cyber--aware--gold.vercel.app-36B8FF?style=for-the-badge&logo=vercel&logoColor=white)](https://cyber-aware-gold.vercel.app/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

An interactive, cursor-reactive cybersecurity awareness web platform built purely with **HTML5, CSS3, and Vanilla JavaScript**—designed to help everyday internet users recognize online threats, decode scams, and practice safer digital habits.

[🌐 Live Website](https://cyber-aware-gold.vercel.app/) •
[🎯 Purpose & Use](#-purpose--use-cases) •
[✨ Features](#-key-features) •
[🎨 Design System](#-design-system) •
[📂 Structure](#-project-structure) •
[🚀 Run Locally](#-getting-started) •
[👩‍💻 Author](#-author)

</div>

---

## 📖 About the Project

**CyberAware** goes beyond a static informational webpage by turning cybersecurity education into an immersive, hands-on experience. Instead of reading passive checklists, visitors explore real-world attack anatomy, inspect suspicious URLs, test sample passphrase entropy locally, spot red flags inside a fictional phishing email inbox, and validate their instincts in a scored scenario quiz.

**Core Objectives:**
- Educate everyday users on high-frequency digital threats without jargon.
- Deliver a responsive, cinematic HUD experience using zero external JS/CSS frameworks.
- Provide practical interactive labs that run **100% locally in the browser** with zero data collection.

---

## 🎯 Purpose & Use Cases

### What This Website Is For
CyberAware is built to **bridge the gap between technical cybersecurity concepts and everyday online behavior**. Most cyberattacks succeed not because software fails, but because people are rushed into clicking fake links, reusing weak passwords, or trusting spoofed messages. CyberAware gives users a safe, visual, hands-on space to learn how those traps work before encountering them in real life.

### Practical Uses & Who It Helps
- **Everyday Internet Users:** Learn how to spot fake sender domains, deceptive URLs, malware attachments, and urgency scams before clicking or sharing credentials.
- **Students & Beginners:** Practice identifying phishing indicators in a risk-free sandbox email, understand password entropy, and test security judgment through a 5-question scenario quiz.
- **Workshops & Awareness Sessions:** Serves as a ready-to-use interactive demo tool for college seminars, cyber safety clubs, or beginner web-development showcases.
- **Quick Emergency Reference:** Provides an immediate 4-step incident response checklist (*Disconnect → Change Passwords → Revoke Sessions & Enable 2FA → Scan & Alert Bank*) if someone suspects they clicked a malicious link.

---

## 🌐 Live Demo

**Deployed on Vercel:** [https://cyber-aware-gold.vercel.app/](https://cyber-aware-gold.vercel.app/)

---

## ✨ Key Features

### 1. Cinematic 3D Hero & Cursor-Reactive HUD
- **Global Neural Constellation Mesh (`#globalMeshCanvas`):** Ambient network nodes drift across the viewport, gently evade the pointer, glow on proximity, and draw live cyan links toward the cursor.
- **3D Projected Wireframe Globe & Holographic Shield:** Pure Canvas 3D rotating Fibonacci-sphere mesh paired with a mouse-reactive 3D perspective shield stage, orbital rings, radar sweep, and live cursor coordinate readout.
- **Smooth Sequential Scroll Reveals:** Elements cascade into view one by one using a rolling `IntersectionObserver` timeline (`.reveal-seq`) with GPU-composited transforms and full `prefers-reduced-motion` support.
- **Micro-Interactions:** Specular cursor-tracked card borders, 3D tilt cards, smooth click color shifts, top scroll-progress bar, and magnetic buttons.

### 2. Threat Intelligence (`Know Your Enemy.`)
Four interactive 3D-tilt cards covering **Phishing Attacks**, **Malware & Ransomware**, **Identity Theft**, and **Online Scams**. Clicking any card opens an accessible **Threat Brief** modal detailing warning signs and concrete prevention steps.

### 3. Attack Lifecycle & URL Decoder (`Anatomy of a Cyber Attack.`)
- **Interactive 5-Stage Kill Chain:** Switch between *Reconnaissance*, *Lure & Delivery*, *Credential Trap*, *Account Takeover*, and *Exfiltration* to inspect attacker tactics and how to break each stage.
- **Visual URL Dissection Guide:** Teaches users how to distinguish subdomains decoy labels from the **true registrable domain** before clicking.

### 4. Digital Defence, Password Entropy Lab & Incident Playbook (`Build Your Digital Defence.`)
- **Six Core Safety Habits:** Unique passphrases, 2FA, link inspection, timely patching, privacy hygiene, and secure network use.
- **Client-Side Passphrase Strength Lab:** Calculates character-pool entropy (bits), brute-force resistance tiers, and live checklist criteria for fictional sample passphrases locally in memory.
- **4-Step Incident Response Playbook:** Immediate action steps if someone accidentally clicks a suspicious link.

### 5. Interactive Phishing Forensics Simulator (`Can You Spot the Trap?`)
A fictional security-alert email sandbox containing **5 clickable warning indicators**:
1. Lookalike sender domain (`paypa1-support-verify.com`)
2. Artificial countdown urgency (`Account Suspended in 2 Hours`)
3. Generic greeting (`Dear Valued Customer`)
4. Unencrypted lookalike credential link (`http://paypa1-login-check.ru/...`)
5. Executable attachment (`Account_Verification_Form.exe`)

Submitting your selection reveals color-coded highlights, score, and forensic explanations for every indicator.

### 6. Cybersecurity Knowledge Quiz (`How Cyber Aware Are You?`)
A 5-question multiple-choice scenario assessment featuring an animated progress bar, immediate per-question feedback and explanations, final cyber-readiness rank, complete answer review, and a restart button.

---

## 🎨 Design System

| Token | Value | Role |
|---|---|---|
| **Background Midnight** | `#080D18` | Primary canvas & deep void backdrop |
| **Surface Navy** | `#111D30` | Cards, panels & elevated containers |
| **Primary Accent** | `#176BCE` | Electric blue CTAs & gradients |
| **Secondary Accent** | `#36B8FF` | Cyan HUD highlights, borders & interactive states |
| **Primary Text** | `#E8F1FF` | High-contrast readable typography |
| **Fonts** | `Space Grotesk` + `Inter` | Geometric display headings + clean body copy |

---

## 🛠️ Tech Stack

- **HTML5:** Semantic landmarks (`<header>`, `<main>`, `<section>`, `<aside>`, `<footer>`), ARIA roles, and accessible modal/tab controls.
- **CSS3:** Custom properties, Flexbox, CSS Grid, `clamp()` fluid typography, keyframe animations, 3D transforms, media queries, and `@media (prefers-reduced-motion: reduce)`.
- **Vanilla JavaScript (ES6+):** Canvas 2D/3D projection math, `IntersectionObserver`, DOM state management, client-side entropy estimation, phishing simulator logic, and quiz engine—with **zero external frameworks or build tools**.

---

## 📂 Project Structure

```text
CyberAware/
├── index.html             # Semantic HTML5 layout, 8 sections & threat detail modal
├── README.md              # Standalone project documentation
├── css/
│   ├── style.css          # Design tokens, HUD layout, spotlight borders, labs & quiz UI
│   ├── animations.css     # Keyframes, orbital/radar loops, sequential reveals & reduced motion
│   └── responsive.css     # Desktop, tablet (<=960px), mobile (<=768px) & small screen rules
└── js/
    ├── main.js            # Boot curtain, reactive mesh, 3D globe, kill chain, modal & Password Lab
    ├── simulation.js      # Interactive 5-flag phishing forensics simulator
    └── quiz.js            # 5-question cybersecurity knowledge quiz engine
```

---

## 🚀 Getting Started

No installation, package manager, or build step is required:

1. **Open the live site:** Visit [https://cyber-aware-gold.vercel.app/](https://cyber-aware-gold.vercel.app/)
2. **Or run locally:**
   - Download or copy the `CyberAware/` folder.
   - Double-click `index.html` to open it in any modern browser, **or** open the folder in VS Code and launch `index.html` with **Live Server**.

---

## 👩‍💻 Author

**Rutuja Deshmukh**  
B.E. Second Year — Artificial Intelligence & Data Science  
MET League of Colleges, Institute of Engineering, Bhujbal Knowledge City

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Site-FF5722?style=for-the-badge&logo=vercel&logoColor=white)](https://rutuja-portfolio-two.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-RutujaDeshmukh29-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/RutujaDeshmukh29)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rutuja--deshmukh29-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/rutuja-deshmukh29)
[![Email](https://img.shields.io/badge/Email-rutuja.deshmukh29%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:rutuja.deshmukh29@gmail.com)

---

## ⚠️ Disclaimer

CyberAware is an independent educational project and is not an official cybersecurity authority. All phishing simulation examples are completely fictional, and neither the Passphrase Lab nor the Quiz collects, transmits, or stores personal information.
