# 🛡️ CyberAware

**Think Before You Click. Stay Ahead of Threats.**

CyberAware is a cursor-reactive, cinematic, and educational cybersecurity awareness platform built purely with **HTML5, CSS3, and Vanilla JavaScript**. Visitors experience dynamic 3D visuals, sequential scroll-triggered storytelling, and interactive security labs.

---

## ✨ Key Features

- **Cursor-Reactive HUD & 3D Visuals:**
  - Global **neural constellation mesh** (`#globalMeshCanvas`) whose nodes evade the cursor, glow on proximity, and draw live cyan links to the pointer.
  - Ambient desktop **cursor spotlight lighting**, cursor-tracked **specular card border glow**, **3D card tilt**, smooth click color transitions, and **magnetic button pull**.
  - Pure Vanilla Canvas **3D projected rotating wireframe globe** + mouse-interactive 3D holographic shield with live cursor coordinate readout.
  - **One-by-one choreographed scroll reveals** (`.reveal-seq`) powered by `IntersectionObserver` so headings, cards, and sections enter sequentially.
- **Threat Intelligence (`Know Your Enemy`):** Four 3D-tilt threat cards (**Phishing Attacks**, **Malware & Ransomware**, **Identity Theft**, **Online Scams**) with an accessible **Inspect Threat Brief** modal.
- **Attack Lifecycle & URL Decoder (`Anatomy of a Cyber Attack`):** Interactive 5-stage cyber kill chain (`Reconnaissance` → `Exfiltration`) showing how attackers operate and how to break each stage, plus a visual URL domain dissection guide.
- **Digital Defence, Password Entropy Lab & Incident Playbook:** Six protection habits, a client-side **Passphrase Strength & Entropy Lab**, and a 4-step emergency response playbook.
- **Interactive Phishing Forensics Simulator (`Can You Spot the Trap?`):** Fictional security email sandbox with 5 clickable red flags (`sender`, `urgency`, `greeting`, `link`, `attachment`) and forensic report scoring.
- **5-Question Knowledge Quiz (`How Cyber Aware Are You?`):** Single-question step flow with animated progress bar, instant explanations, final rank, full review, and restart.

---

## 📂 Project Structure

```text
CyberAware/
├── index.html             ← Semantic HTML5 structure + all interactive sections & modal
├── README.md              ← Project documentation
├── css/
│   ├── style.css          ← Design system, cursor reticle, border glow, labs & quiz UI
│   ├── animations.css     ← Keyframes, 3D/radar loops, sequential scroll reveals & reduced motion
│   └── responsive.css     ← Breakpoints for tablet, mobile nav & small screens
└── js/
    ├── main.js            ← Reactive mesh, cursor FX, 3D globe, kill chain, modal & Password Lab
    ├── simulation.js      ← Interactive phishing forensics simulator
    └── quiz.js            ← 5-question cybersecurity knowledge quiz
```

---

## 🚀 How to Run

1. Open `index.html` directly in any modern browser, **or**
2. Right-click `index.html` in VS Code and select **Open with Live Server**.

> **Disclaimer:** CyberAware is an independent educational project. All phishing simulation samples and passphrase lab tests run locally in your browser without collecting any personal data.
