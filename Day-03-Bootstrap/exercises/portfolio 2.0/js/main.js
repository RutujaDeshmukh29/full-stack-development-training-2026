"use strict";

/* ==========================================================================
   Portfolio Data (100% synced with original TypeScript portfolio)
   ========================================================================== */
const LEVEL_SEGMENTS = {
  Advanced: 3,
  Intermediate: 2,
  Foundational: 1,
};

const TECH_GROUPS = [
  {
    title: "AI / ML Core",
    accent: "sky",
    items: [
      { name: "LangChain", emoji: "🔗", level: "Advanced" },
      { name: "LangGraph", emoji: "🕸️", level: "Advanced" },
      { name: "RAG Pipelines", emoji: "🧠", level: "Advanced" },
      { name: "Prompt Engineering", emoji: "✨", level: "Advanced" },
      { name: "LLM Applications", emoji: "🤖", level: "Advanced" },
      { name: "Groq API", emoji: "⚡", level: "Intermediate" },
    ],
  },
  {
    title: "Backend & Frameworks",
    accent: "silver",
    items: [
      { name: "Python", emoji: "🐍", level: "Advanced" },
      { name: "FastAPI", emoji: "🚀", level: "Advanced" },
      { name: "Django", emoji: "🎸", level: "Intermediate" },
      { name: "Streamlit", emoji: "📊", level: "Advanced" },
      { name: "Sentence Transformers", emoji: "🔢", level: "Intermediate" },
      { name: "Hugging Face", emoji: "🤗", level: "Foundational" },
    ],
  },
  {
    title: "Frontend & Databases",
    accent: "ice",
    items: [
      { name: "Next.js", emoji: "⬛", level: "Intermediate" },
      { name: "React", emoji: "⚛️", level: "Intermediate" },
      { name: "Tailwind CSS", emoji: "🎨", level: "Advanced" },
      { name: "ChromaDB", emoji: "🗄️", level: "Advanced" },
      { name: "PostgreSQL", emoji: "🐘", level: "Foundational" },
      { name: "Git / GitHub", emoji: "🐙", level: "Advanced" },
    ],
  },
];

const EXTRA_TAGS = [
  "SQL",
  "VS Code",
  "IoT",
  "Android Studio",
  "Raspberry Pi",
  "Node.js",
  "Semantic Search",
  "Vector Embeddings",
  "API Integration",
  "Workflow Orchestration",
];

const PROJECTS = [
  {
    id: "workspace",
    title: "AI Multi-Agent Research & Engineering Workspace",
    subtitle: "Flagship Project",
    description:
      "A collaborative AI workspace where 6 specialized agents work together to research, plan, build, and solve complex technical problems using a production-ready LangGraph state machine.",
    longDesc:
      "An ambitious multi-agent system designed as a full-stack AI SaaS product. It orchestrates 6 specialized agents (Router, Research, Code, Plan, Critique, and Memory) using LangGraph. The system features real-time Server-Sent Events (SSE) streaming for agent actions and maintains persistent state and memory using Supabase (PostgreSQL + pgvector).",
    tech: ["Next.js", "FastAPI", "LangGraph", "Supabase", "pgvector", "Groq API"],
    features: [
      "6 specialized AI agents orchestrated with LangGraph",
      "Real-time Server-Sent Events (SSE) streaming for agent actions",
      "Contextual memory with Supabase PostgreSQL + pgvector",
      "Intelligent routing & workflow orchestration state machine",
      "Research workflows with semantic retrieval",
      "Modern SaaS-style frontend with Next.js",
    ],
    github: "https://github.com/RutujaDeshmukh29/AI-Multi-Agent-Research-Engineering-Workspace.git",
    demo: "https://ai-multi-agent-workspace.vercel.app/",
    icon: "bi-robot",
    badge: "🏆 Flagship",
    accent: "sky",
  },
  {
    id: "adapted-ai",
    title: "AdaptEd AI",
    subtitle: "Full-Stack AI & Adaptive EdTech Platform",
    description:
      "An AI-powered adaptive learning platform that replaces one-size-fits-all education with a dynamic learner model that continuously tracks topic mastery, calibrates question difficulty in real time, and personalizes study paths based on individual student performance.",
    longDesc:
      "Traditional educational software delivers fixed, static study plans that ignore differences in student pacing, prior knowledge, and learning gaps. AdaptEd AI solves this by implementing a closed-loop Learn → Measure → Adapt → Improve architecture driven by an active mathematical learner model.\n\nThe platform integrates a private, local Retrieval-Augmented Generation (RAG) pipeline allowing students to upload syllabuses and textbooks for grounded, citation-backed tutoring across 6 pedagogical personas (including Socratic Guide, Exam/Viva Prep, and Code-First Mentor). Using an Exponential Moving Average (EMA) algorithm, it continuously recalculates student topic mastery and cognitive caliber to dynamically unlock prerequisite roadmap nodes, prescribe explainable Next Best Learning Actions (NBLA), and formulate targeted Python coding challenges for weak topics. Additionally, it features an interactive Vector Diagram Studio and a dedicated Parent Observer Portal with real-time study telemetry and non-repeating sync keys that keep student learning workspaces strictly secure.",
    tech: ["Next.js 16", "TypeScript", "FastAPI", "Gemini AI", "ChromaDB", "PostgreSQL"],
    features: [
      "Dynamic Learner Modeling & EMA Mastery prescribing data-backed Next Best Learning Actions",
      "Privacy-First Local RAG & Document Intelligence with exact page number citations",
      "Adaptive AI Tutor with 6 Pedagogical Personas including voice recognition and audio narration",
      "Weak-Topic Coding Lab & Real-Time AI Reviewer analyzing Big-O time/space complexity",
      "Vector Diagram Studio & Visualizer with live Mermaid syntax editing and SVG exports",
      "Dual-Factor Parent Observer Portal with real-time study telemetry and zero access to student tests",
    ],
    github: "https://github.com/RutujaDeshmukh29/Adaptive-AI",
    demo: "https://adaptive-ai-seven.vercel.app/",
    icon: "bi-diagram-2",
    badge: "🧠 Adaptive EdTech AI",
    accent: "silver",
  },
  {
    id: "signaliq",
    title: "SignalIQ",
    subtitle: "AI-Powered Market & Competitive Intelligence Dashboard",
    description:
      "A strategic dashboard that collects trending market signals, scores them by velocity, and surfaces ranked insights with AI-generated action steps so you know what's moving before your competitors do.",
    longDesc:
      "SignalIQ was built to solve the data overload problem for founders and strategists. Instead of spending hours reading generic news feeds, SignalIQ uses a custom recommendation engine to scan public sources and score signals based on recency, velocity, and relevance to your specific industry. It features a transparent weighting system that learns from your feedback, a 3D-reactive user interface with ambient glows, dynamic Recharts velocity tracking, and an automated Competitor Radar to track rival brand mentions in real-time.",
    tech: ["React", "Vite", "React Router", "Recharts", "CSS", "LocalStorage"],
    features: [
      "Personalized Intelligence Feed",
      "Competitor Radar tracking threats/opportunities",
      "Interactive 7-day trend velocity visualization",
      "Transparent Recommendation Engine with feedback loops",
      "AI Daily Digest executive summaries",
      "Premium Reactive UI with 3D tilting and glassmorphism",
    ],
    github: "https://github.com/RutujaDeshmukh29/SignalIQ.git",
    demo: "https://signaliq-ai.vercel.app/",
    icon: "bi-graph-up-arrow",
    badge: "🚀 Live Demo",
    accent: "ice",
  },
  {
    id: "learning",
    title: "AI Learning Companion",
    subtitle: "RAG-Powered Study Platform",
    description:
      "An intelligent study platform that turns your PDFs into interactive learning experiences using RAG, semantic search, and adaptive AI.",
    longDesc:
      "Built and deployed an AI-powered learning platform that processes PDFs into a vector knowledge base. Users can chat with their documents, get AI-generated summaries, quizzes, coding challenges, and personalized roadmaps. The hybrid RAG pipeline delivers contextually accurate responses with ChromaDB.",
    tech: ["Python", "Streamlit", "ChromaDB", "Sentence Transformers", "Groq API", "RAG"],
    features: [
      "PDF chat with semantic search & RAG",
      "90%+ retrieval accuracy on custom study PDFs",
      "AI summaries, quizzes & coding challenges",
      "Personalized learning roadmaps",
      "5 adaptive learning modes",
      "Voice interaction & analytics dashboard",
    ],
    github: "https://github.com/RutujaDeshmukh29/AI-Learning-Companion-Study-Assistant",
    demo: "https://ai-learning-companion-study-assistanti.streamlit.app/",
    icon: "bi-book",
    badge: "🚀 Live Demo",
    accent: "sky",
  },
  {
    id: "ecocart",
    title: "EcoCart",
    subtitle: "Full-Stack E-Commerce & Plastic Offset Platform",
    description:
      "A modern, eco-conscious e-commerce web application featuring nature-infused glassmorphism aesthetics, floating leaf micro-animations, real-time plastic offset tracking, and printable order certificates.",
    longDesc:
      "EcoCart is a full-stack sustainable e-commerce platform built to promote eco-friendly consumer habits while quantifying environmental impact in real time. Built with Django 5 and Django REST Framework, the platform delivers a cohesive zero-waste shopping experience across 14 custom-designed UI pages. It incorporates a custom nature glassmorphism design system with CSS particle physics, a persistent localStorage cart manager, real-time promo discount engine, resilient multi-step checkout with payment simulation fallbacks, and printable order certificate generation.",
    tech: [
      "Python",
      "Django 5",
      "Django REST Framework",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "WhiteNoise",
      "Vercel Serverless",
      "SQLite",
    ],
    features: [
      "Nature Glassmorphism Design System with CSS floating leaf particle animations",
      "Real-time product-level plastic saved metrics (plastic_saved_kg)",
      "Persistent client-side localStorage shopping cart and promo discount engine",
      "Resilient multi-step checkout pipeline with automated printable order certificates",
      "Custom user management supporting profile picture uploads and SVG avatar fallbacks",
      "Serverless deployment on Vercel with WhiteNoise static asset delivery",
    ],
    github: "https://github.com/RutujaDeshmukh29/EcoCart",
    demo: "https://ecocart-ecom-website.vercel.app/",
    icon: "bi-leaf",
    badge: "🚀 Live Demo",
    accent: "silver",
  },
  {
    id: "agrobot",
    title: "AgroBot — AI Autonomous Mower",
    subtitle: "IoT + AI + Research Publication",
    description:
      "An AI-powered autonomous mowing system with Raspberry Pi integration, real-time Android monitoring, and intelligent workflow automation.",
    longDesc:
      "Developed a complete autonomous agricultural system combining AI algorithms, Raspberry Pi hardware, and Android mobile control. The system features real-time mission control, intelligent path planning, and automated workflows. This project was presented at IET Expo 2026 and published in IJARCCE.",
    tech: ["Python", "Raspberry Pi", "Node.js", "Android Studio", "Java", "IoT"],
    features: [
      "Autonomous navigation & path planning",
      "Real-time Android monitoring app",
      "Raspberry Pi + Node.js communication",
      "Mission control & remote operation",
      "Research published in IJARCCE",
      "Presented at IET Expo 2026",
    ],
    github: "https://github.com/RutujaDeshmukh29/AI-Powered-Smart-Robotic-Lawn-Mower",
    demo: "https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/",
    icon: "bi-cpu",
    badge: "📄 Published",
    accent: "ice",
  },
];

const ARCHITECTURES = [
  {
    title: "RAG Pipeline",
    subtitle: "Retrieval-Augmented Generation",
    accent: "sky",
    steps: [
      { icon: "bi-database", label: "Document Ingest", desc: "PDFs, text, data sources" },
      { icon: "bi-search", label: "Semantic Search", desc: "Vector embeddings + ChromaDB" },
      { icon: "bi-layers", label: "Context Retrieval", desc: "Top-k semantic chunks" },
      { icon: "bi-robot", label: "LLM Response", desc: "Groq API + context" },
    ],
  },
  {
    title: "Multi-Agent System",
    subtitle: "LangGraph Orchestration",
    accent: "silver",
    steps: [
      { icon: "bi-diagram-3", label: "Router Agent", desc: "Intelligent task routing" },
      { icon: "bi-robot", label: "Specialist Agents", desc: "Research, Code, Plan, Critique" },
      { icon: "bi-memory", label: "Memory Manager", desc: "Persistent Supabase state" },
      { icon: "bi-bezier2", label: "Output Synthesis", desc: "Unified response delivery" },
    ],
  },
  {
    title: "Semantic Retrieval",
    subtitle: "Vector Search Workflow",
    accent: "ice",
    steps: [
      { icon: "bi-database", label: "Chunk & Embed", desc: "Sentence Transformers" },
      { icon: "bi-git", label: "Hybrid Search", desc: "Dense + sparse retrieval" },
      { icon: "bi-layers", label: "Re-ranking", desc: "Relevance scoring" },
      { icon: "bi-robot", label: "Grounded Answer", desc: "Source-cited response" },
    ],
  },
];

const CERTIFICATIONS = [
  {
    name: "Introduction to Generative AI",
    issuer: "Google Cloud via Simplilearn SkillUp",
    date: "Issued May 2026",
    skills: ["Generative AI", "Large Language Models", "Prompt Engineering", "AI Workflows"],
    accent: "sky",
    link: "assets/certificates/rutuja-deshmukh-generative-ai.pdf",
  },
  {
    name: "Big Data Analytics Projects with Apache Spark",
    issuer: "Infosys Springboard",
    date: "Issued Feb 2026",
    skills: ["Apache Spark", "Big Data Analytics", "Distributed Computing"],
    accent: "silver",
    link: "assets/certificates/rutuja-deshmukh-apache-spark.pdf",
  },
  {
    name: "Python 3.4.3 Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    date: "Issued Dec 2025",
    skills: ["Python (Programming Language)", "Problem Solving", "Data Structures"],
    accent: "ice",
    link: "assets/certificates/rutuja-deshmukh-python-iit-bombay.pdf",
  },
  {
    name: "AWS Academy Graduate – Cloud Foundations",
    issuer: "Amazon Web Services (AWS)",
    date: "Issued Oct 2025",
    skills: ["Cloud Computing", "AWS Core Services", "Cloud Security", "Deployment"],
    accent: "sky",
    link: "assets/certificates/rutuja-deshmukh-aws-foundations.pdf",
  },
  {
    name: "Java Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    date: "Issued Apr 2025",
    skills: ["Java", "Object-Oriented Programming (OOP)"],
    accent: "silver",
    link: "assets/certificates/rutuja-deshmukh-java-iit-bombay.pdf",
  },
  {
    name: "Database Management System",
    issuer: "Infosys Springboard",
    date: "Issued Sep 2024",
    skills: ["Database Management System (DBMS)", "SQL"],
    accent: "ice",
    link: "assets/certificates/rutuja-deshmukh-dbms-infosys.pdf",
  },
];

const ACHIEVEMENTS = [
  {
    icon: "bi-trophy",
    title: "IET Expo 2026",
    subtitle: "National-Level Technical Exhibition",
    desc: "Presented AgroBot at IET Expo 2026, a prestigious national-level technical innovation and project exhibition.",
    tag: "🏆 National Stage",
    accent: "sky",
  },
  {
    icon: "bi-book",
    title: "Research Publication – IJARCCE",
    subtitle: "International Journal Publication",
    desc: "Published 'AgroBot — AI-Powered Autonomous Grass Mower' in the International Journal of Advanced Research in Computer and Communication Engineering.",
    tag: "📄 Published Research",
    accent: "ice",
    link: "https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/",
    linkLabel: "Read Paper",
  },
  {
    icon: "bi-star",
    title: "89.76% – Diploma AIML",
    subtitle: "K. K. Wagh Polytechnic",
    desc: "Achieved 89.76% in the Diploma in Artificial Intelligence and Machine Learning — top performance in core AI subjects.",
    tag: "🎓 Academic Excellence",
    accent: "silver",
  },
  {
    icon: "bi-cpu",
    title: "AI Engineering Projects",
    subtitle: "Production-Grade Applications",
    desc: "Built and deployed AI applications involving RAG workflows, conversational AI, vector databases, multi-agent systems, and intelligent automation.",
    tag: "🚀 Production AI",
    accent: "sky",
  },
  {
    icon: "bi-award",
    title: "92.80% – SSC Examination",
    subtitle: "Shree Ram Vidhyalaya, Nashik",
    desc: "Secured 92.80% in the Secondary School Certificate examination, demonstrating strong foundational academic performance.",
    tag: "📊 Academic Record",
    accent: "silver",
  },
  {
    icon: "bi-stars",
    title: "Live AI Deployment",
    subtitle: "Streamlit Cloud",
    desc: "Deployed the AI Learning Companion publicly on Streamlit Cloud — a fully functional RAG-powered study assistant accessible to users worldwide.",
    tag: "🌐 Live Product",
    accent: "ice",
    link: "https://ai-learning-companion-study-assistanti.streamlit.app/",
    linkLabel: "Try It Live",
  },
];

const ACCENT_MAP = {
  sky: { text: "text-sky", pill: "pill-sky", iconBg: "linear-gradient(135deg, #e2e8f0, #7dd3fc, #38bdf8)" },
  silver: { text: "text-silver-bright", pill: "pill-silver", iconBg: "linear-gradient(135deg, #f8fafc, #cbd5e1, #94a3b8)" },
  ice: { text: "text-ice", pill: "pill-ice", iconBg: "linear-gradient(135deg, #bae6fd, #38bdf8, #0284c7)" },
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================================================
   Dynamic Renderers
   ========================================================================== */
function renderTechStack() {
  const grid = document.getElementById("tech-stack-grid");
  const cloud = document.getElementById("extra-tags-cloud");
  if (grid) {
    grid.innerHTML = TECH_GROUPS.map((group) => {
      const a = ACCENT_MAP[group.accent];
      const rowsHtml = group.items
        .map((item) => {
          const active = LEVEL_SEGMENTS[item.level];
          const bars = [1, 2, 3]
            .map(
              (s) =>
                `<span class="seg-bar ${s <= active ? `active-${group.accent}` : ""}"></span>`
            )
            .join("");
          return `
            <div class="tech-row">
              <div class="d-flex align-items-center gap-2 text-truncate">
                <span>${item.emoji}</span>
                <span class="small fw-medium text-ice-white text-truncate">${escapeHtml(item.name)}</span>
              </div>
              <div class="d-flex align-items-center gap-2 flex-shrink-0 ms-2">
                <span class="font-mono ${a.text}" style="font-size: 0.68rem;">${item.level}</span>
                <div class="d-flex align-items-center gap-1" aria-label="${item.level} proficiency">
                  ${bars}
                </div>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="col-md-4">
          <div class="glass tilt-card h-100 p-4 reveal">
            <span class="pill-chip ${a.pill} mb-4">${escapeHtml(group.title)}</span>
            <div class="d-flex flex-column gap-2">${rowsHtml}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  if (cloud) {
    cloud.innerHTML = EXTRA_TAGS.map(
      (tag) => `<span class="glass-surface extra-tag-pill">${escapeHtml(tag)}</span>`
    ).join("");
  }
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project, index) => {
    const a = ACCENT_MAP[project.accent];
    const isFlagship = project.id === "workspace";
    const featuresHtml = project.features
      .slice(0, 4)
      .map(
        (f) => `
          <div class="col-sm-6 d-flex align-items-start gap-2">
            <i class="bi bi-stars ${a.text} flex-shrink-0" style="font-size: 0.72rem; margin-top: 2px;"></i>
            <span class="small text-slate" style="font-size: 0.78rem;">${escapeHtml(f)}</span>
          </div>
        `
      )
      .join("");

    const techHtml = project.tech
      .slice(0, 5)
      .map((t) => `<span class="project-tech-pill">${escapeHtml(t)}</span>`)
      .join("");

    const demoBtn = project.demo
      ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn-primary-sky text-decoration-none py-2 px-3 ms-auto" style="font-size: 0.8rem;">
           <i class="bi bi-box-arrow-up-right me-1"></i> ${project.id === "agrobot" ? "Paper" : "Demo"}
         </a>`
      : "";

    const githubBtn = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-ghost-silver text-decoration-none py-2 px-3" style="font-size: 0.8rem;">
           <i class="bi bi-github me-1"></i> Code
         </a>`
      : "";

    return `
      <div class="col-md-6">
        <div class="glass tilt-card h-100 p-4 d-flex flex-column justify-content-between reveal ${isFlagship ? "project-flagship" : ""}">
          <div>
            <div class="d-flex align-items-start justify-content-between gap-3 mb-3">
              <div class="d-flex align-items-center gap-3">
                <div class="icon-box-md flex-shrink-0" style="background: ${a.iconBg}; border: none;">
                  <i class="bi ${project.icon} text-obsidian"></i>
                </div>
                <div>
                  <div class="font-mono text-uppercase ${a.text}" style="font-size: 0.68rem; letter-spacing: 0.08em;">
                    ${escapeHtml(project.subtitle)}
                  </div>
                  <h3 class="h5 font-display fw-bold text-ice-white mb-0">
                    ${escapeHtml(project.title)}
                  </h3>
                </div>
              </div>
              ${project.badge ? `<span class="pill-chip ${a.pill} flex-shrink-0">${escapeHtml(project.badge)}</span>` : ""}
            </div>

            <p class="small text-slate mb-3" style="line-height: 1.6;">
              ${escapeHtml(project.description)}
            </p>

            <div class="row g-2 mb-3">${featuresHtml}</div>
            <div class="d-flex flex-wrap gap-1 mb-4">${techHtml}</div>
          </div>

          <div class="d-flex flex-wrap gap-2 pt-3 border-top-silver">
            <button
              type="button"
              class="btn-ghost-silver py-2 px-3 ${a.text}"
              style="font-size: 0.8rem;"
              data-project-index="${index}"
            >
              Details <i class="bi bi-chevron-right ms-1"></i>
            </button>
            ${githubBtn}
            ${demoBtn}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderArchitectures() {
  const grid = document.getElementById("architecture-grid");
  if (!grid) return;

  grid.innerHTML = ARCHITECTURES.map((arch, idx) => {
    const a = ACCENT_MAP[arch.accent];
    const stepsHtml = arch.steps
      .map(
        (step, si) => `
          <div>
            <div class="arch-node">
              <div class="icon-box-sm flex-shrink-0">
                <i class="bi ${step.icon} ${a.text}"></i>
              </div>
              <div class="min-w-0">
                <div class="font-display fw-semibold text-ice-white" style="font-size: 0.82rem;">
                  ${escapeHtml(step.label)}
                </div>
                <div class="text-slate text-truncate" style="font-size: 0.72rem;">
                  ${escapeHtml(step.desc)}
                </div>
              </div>
            </div>
            ${si < arch.steps.length - 1 ? '<div class="arch-arrow"><i class="bi bi-arrow-down"></i></div>' : ""}
          </div>
        `
      )
      .join("");

    return `
      <div class="col-md-4">
        <div class="glass tilt-card h-100 p-4 reveal">
          <div class="d-flex align-items-start justify-content-between gap-2 mb-4">
            <div>
              <div class="font-mono text-uppercase ${a.text} mb-1" style="font-size: 0.68rem; letter-spacing: 0.14em;">
                ${escapeHtml(arch.subtitle)}
              </div>
              <h3 class="h5 font-display fw-bold text-ice-white mb-0">${escapeHtml(arch.title)}</h3>
            </div>
            <span class="pill-chip pill-silver">0${idx + 1}</span>
          </div>

          <div class="d-flex flex-column gap-1">${stepsHtml}</div>

          <div class="mt-4 pt-3 border-top-silver d-flex align-items-center justify-content-between">
            <span class="font-mono small text-slate">${arch.steps.length} pipeline stages</span>
            <span class="font-mono small ${a.text}">Production-ready</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderCertifications() {
  const grid = document.getElementById("certifications-grid");
  if (!grid) return;

  grid.innerHTML = CERTIFICATIONS.map((cert) => {
    const a = ACCENT_MAP[cert.accent];
    const skillsHtml = cert.skills
      .map((s) => `<span class="project-tech-pill">${escapeHtml(s)}</span>`)
      .join("");

    return `
      <div class="col-md-6 col-lg-4">
        <div class="glass tilt-card h-100 p-4 d-flex flex-column justify-content-between reveal">
          <div>
            <div class="d-flex align-items-center justify-content-between mb-3">
              <span class="pill-chip ${a.pill}" style="font-size: 0.65rem;">${escapeHtml(cert.date)}</span>
              <i class="bi bi-award fs-5 ${a.text}"></i>
            </div>
            <h3 class="h5 font-display fw-bold text-ice-white mb-1">${escapeHtml(cert.name)}</h3>
            <p class="small text-slate mb-4">${escapeHtml(cert.issuer)}</p>
          </div>

          <div>
            <div class="d-flex flex-wrap gap-1 mb-3">${skillsHtml}</div>
            <div class="pt-3 border-top-silver">
              <a
                href="${cert.link}"
                target="_blank"
                rel="noopener noreferrer"
                class="font-mono small ${a.text} text-decoration-none hover-underline"
              >
                <i class="bi bi-box-arrow-up-right me-1"></i> Verify Credentials
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderAchievements() {
  const grid = document.getElementById("achievements-grid");
  if (!grid) return;

  grid.innerHTML = ACHIEVEMENTS.map((item) => {
    const a = ACCENT_MAP[item.accent];
    const linkHtml = item.link
      ? `<div class="pt-3 border-top-silver">
           <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="font-mono small ${a.text} text-decoration-none hover-underline">
             ${escapeHtml(item.linkLabel)} <i class="bi bi-box-arrow-up-right ms-1"></i>
           </a>
         </div>`
      : "";

    return `
      <div class="col-sm-6 col-lg-4">
        <div class="glass tilt-card h-100 p-4 d-flex flex-column justify-content-between reveal">
          <div>
            <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
              <div class="icon-box-md flex-shrink-0" style="background: ${a.iconBg}; border: none;">
                <i class="bi ${item.icon} text-obsidian"></i>
              </div>
              <span class="pill-chip ${a.pill}">${escapeHtml(item.tag)}</span>
            </div>
            <h3 class="h5 font-display fw-bold text-ice-white mb-1">${escapeHtml(item.title)}</h3>
            <p class="font-mono small ${a.text} mb-2">${escapeHtml(item.subtitle)}</p>
            <p class="small text-slate mb-3" style="line-height: 1.6;">${escapeHtml(item.desc)}</p>
          </div>
          ${linkHtml}
        </div>
      </div>
    `;
  }).join("");
}

/* ==========================================================================
   Project Details Bootstrap Modal
   ========================================================================== */
function setupProjectModal() {
  const modalEl = document.getElementById("projectModal");
  if (!modalEl || typeof bootstrap === "undefined") return;
  const modal = new bootstrap.Modal(modalEl);

  document.getElementById("projects-grid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-project-index]");
    if (!btn) return;
    const project = PROJECTS[Number(btn.getAttribute("data-project-index"))];
    if (!project) return;

    const a = ACCENT_MAP[project.accent];
    document.getElementById("modal-icon-box").style.background = a.iconBg;
    document.getElementById("modal-icon").className = `bi ${project.icon} fs-4 text-obsidian`;

    const badgeEl = document.getElementById("modal-badge");
    badgeEl.textContent = project.badge || "";
    badgeEl.className = `font-mono small mb-1 ${a.text}`;

    document.getElementById("projectModalTitle").textContent = project.title;
    document.getElementById("modal-long-desc").textContent = project.longDesc;

    document.getElementById("modal-features").innerHTML = project.features
      .map(
        (f) => `
          <div class="col-sm-6 d-flex align-items-start gap-2">
            <i class="bi bi-chevron-right ${a.text} flex-shrink-0" style="font-size: 0.78rem; margin-top: 2px;"></i>
            <span class="small text-slate">${escapeHtml(f)}</span>
          </div>
        `
      )
      .join("");

    document.getElementById("modal-tech").innerHTML = project.tech
      .map((t) => `<span class="pill-chip ${a.pill}">${escapeHtml(t)}</span>`)
      .join("");

    const actions = [];
    if (project.github) {
      actions.push(
        `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-ghost-silver flex-fill justify-content-center text-decoration-none">
           <i class="bi bi-github me-2"></i> GitHub
         </a>`
      );
    }
    if (project.demo) {
      actions.push(
        `<a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn-primary-sky flex-fill justify-content-center text-decoration-none">
           <i class="bi bi-box-arrow-up-right me-2"></i> ${project.id === "agrobot" ? "View Paper" : "Live Demo"}
         </a>`
      );
    }
    document.getElementById("modal-actions").innerHTML = actions.join("");
    modal.show();
  });
}

/* ==========================================================================
   Typing Effect
   ========================================================================== */
function setupTypingEffect() {
  const target = document.getElementById("typing-role");
  if (!target) return;

  const words = [
    "Generative AI Engineer",
    "RAG Pipeline Builder",
    "Multi-Agent Architect",
    "LLM Application Dev",
    "AI Workflow Engineer",
  ];

  let wordIdx = 0;
  let charIdx = 0;
  let deleting = false;

  const tick = () => {
    const word = words[wordIdx];
    if (!deleting && charIdx < word.length) {
      charIdx++;
      target.textContent = word.slice(0, charIdx);
      setTimeout(tick, 80);
    } else if (!deleting && charIdx === word.length) {
      deleting = true;
      setTimeout(tick, 2000);
    } else if (deleting && charIdx > 0) {
      charIdx--;
      target.textContent = word.slice(0, charIdx);
      setTimeout(tick, 45);
    } else {
      deleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      setTimeout(tick, 200);
    }
  };
  tick();
}

/* ==========================================================================
   Cursor-Reactive System (Spotlight, Nebula, 3D Tilt, Magnetic, Particles)
   ========================================================================== */
function setupCursorEffects() {
  const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reducedMotion) return;

  const spotlight = document.getElementById("cursor-spotlight");
  const nebula = document.getElementById("cursor-nebula");
  const navbar = document.getElementById("mainNavbar");
  const hero = document.getElementById("hero");
  const orbit = document.getElementById("portrait-orbit");
  const portrait = document.getElementById("portrait-frame");

  // Global spotlight + subtle nebula shift
  window.addEventListener(
    "mousemove",
    (e) => {
      if (spotlight) {
        spotlight.style.opacity = "1";
        spotlight.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, rgba(56, 189, 248, 0.11), rgba(226, 232, 240, 0.045) 42%, transparent 72%)`;
      }
      if (nebula) {
        const nx = (e.clientX / window.innerWidth - 0.5) * 26;
        const ny = (e.clientY / window.innerHeight - 0.5) * 26;
        nebula.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
      }
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    if (spotlight) spotlight.style.opacity = "0";
  });

  // Navbar capsule cursor sheen
  if (navbar) {
    navbar.addEventListener("mousemove", (e) => {
      const rect = navbar.getBoundingClientRect();
      navbar.style.setProperty("--nx", `${e.clientX - rect.left}px`);
      navbar.style.setProperty("--ny", `${e.clientY - rect.top}px`);
    });
  }

  // Hero portrait subtle 3D reaction
  if (hero && orbit && portrait) {
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const t = `perspective(950px) rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg)`;
      orbit.style.transform = t;
      portrait.style.transform = t;
    });
    hero.addEventListener("mouseleave", () => {
      orbit.style.transform = "none";
      portrait.style.transform = "none";
    });
  }

  // 3D Tilt & Illuminated Border on Cards
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rx = -(y / rect.height - 0.5) * 5;
      const ry = (x / rect.width - 0.5) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
  });

  // Magnetic Hover on Buttons & Social Links
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate3d(0, 0, 0)";
    });
  });
}

function setupParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const count = window.innerWidth < 768 ? 30 : 65;
  const palette = ["rgba(56,189,248,", "rgba(125,211,252,", "rgba(203,213,225,", "rgba(248,250,252,"];
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.5 + 0.5,
    alpha: Math.random() * 0.45 + 0.15,
    color: palette[Math.floor(Math.random() * palette.length)],
  }));

  const cursor = { x: -9999, y: -9999 };
  if (finePointer && !reducedMotion) {
    window.addEventListener("mousemove", (e) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
    }, { passive: true });
    document.addEventListener("mouseleave", () => {
      cursor.x = -9999;
      cursor.y = -9999;
    });
  }

  let animId = 0;
  const draw = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const cdx = cursor.x - p.x;
      const cdy = cursor.y - p.y;
      const cDist = Math.hypot(cdx, cdy);

      if (finePointer && !reducedMotion && cDist < 170) {
        const prox = 1 - cDist / 170;
        p.x += cdx * 0.0025 * prox;
        p.y += cdy * 0.0025 * prox;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.2 * prox})`;
        ctx.lineWidth = 0.7;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(cursor.x, cursor.y);
        ctx.stroke();
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(203, 213, 225, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      const boost = finePointer && cDist < 160 ? (1 - cDist / 160) * 0.45 : 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r + boost * 0.9, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${Math.min(p.alpha + boost, 0.9)})`;
      ctx.fill();

      if (!reducedMotion) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
      }
    }

    if (!reducedMotion && !document.hidden) {
      animId = requestAnimationFrame(draw);
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reducedMotion) {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(draw);
    }
  });

  draw();
}

/* ==========================================================================
   Navigation Scrollspy & Reveal Animations
   ========================================================================== */
function setupNavigationAndReveal() {
  const navbar = document.getElementById("mainNavbar");
  const navCollapse = document.getElementById("navbarContent");
  const navLinks = Array.from(document.querySelectorAll(".nav-pill-link"));

  window.addEventListener(
    "scroll",
    () => {
      if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  // Close mobile collapse on nav click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse?.classList.contains("show") && typeof bootstrap !== "undefined") {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Active section highlight
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((l) => {
          l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
  );

  navLinks.forEach((l) => {
    const id = l.getAttribute("href")?.replace("#", "");
    const el = id ? document.getElementById(id) : null;
    if (el) sectionObserver.observe(el);
  });

  // Scroll reveal observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.getElementById("back-to-top")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  renderTechStack();
  renderProjects();
  renderArchitectures();
  renderCertifications();
  renderAchievements();

  setupProjectModal();
  setupTypingEffect();
  setupNavigationAndReveal();
  setupCursorEffects();
  setupParticles();
});
