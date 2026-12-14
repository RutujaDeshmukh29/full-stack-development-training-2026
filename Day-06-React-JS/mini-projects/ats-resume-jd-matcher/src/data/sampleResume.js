export const DEFAULT_TEMPLATE = 'executive';

export const SAMPLE_RESUME = {
  personal: {
    fullName: 'Rutuja Deshmukh',
    role: 'Aspiring AI Engineer | Building AI Applications for Real-World Problems',
    email: 'rutujadeshmukh634@gmail.com',
    phone: '+91 9960310522',
    location: 'Nashik, Maharashtra, India',
    linkedin: 'https://www.linkedin.com/in/rutuja-deshmukh29',
    github: 'https://github.com/RutujaDeshmukh29',
    portfolio: 'https://rutuja-portfolio-two.vercel.app',
    profileImage: '',
    showProfileImage: false,
    summary:
      'B.E. Artificial Intelligence & Data Science student (2nd year) with a 3-year Diploma in AI & ML. Builds and deploys practical AI applications with Python, LLMs, RAG, and multi-agent workflows using FastAPI and Next.js. Experience across personal AI products, a Python/Django internship, a 24-hour hackathon, IJARCCE research publication, and a client-based engineering workspace. Seeking internships and entry-level AI/ML engineering roles.',
  },
  skills: [
    'Python',
    'Generative AI',
    'RAG',
    'LLM',
    'LangChain',
    'LangGraph',
    'Multi-Agent Systems',
    'FastAPI',
    'Django',
    'REST APIs',
    'PostgreSQL',
    'Supabase',
    'pgvector',
    'ChromaDB',
    'Next.js',
    'React',
    'JavaScript',
    'TypeScript',
    'SQL',
    'Tailwind CSS',
    'Git',
    'Hugging Face',
    'Groq API',
    'Gemini API',
  ],
  skillCategories: [
    {
      id: 'cat-1',
      category: 'AI / Generative AI',
      items:
        'Generative AI, RAG, LLM Integration, LangChain, LangGraph, Multi-Agent Systems, Prompt Engineering, Semantic Search, Vector Embeddings',
    },
    {
      id: 'cat-2',
      category: 'Programming & Backend',
      items: 'Python, SQL, JavaScript, FastAPI, Django, REST APIs',
    },
    {
      id: 'cat-3',
      category: 'Databases',
      items: 'PostgreSQL, Supabase, pgvector, SQLite, ChromaDB',
    },
    {
      id: 'cat-4',
      category: 'Frontend',
      items: 'Next.js, React, TypeScript, Streamlit, Tailwind CSS',
    },
    {
      id: 'cat-5',
      category: 'Tools & Platforms',
      items: 'Git, GitHub, VS Code, Hugging Face, Groq API, Gemini API',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      title: 'Python Application Development & Data Engineering Intern',
      organization: 'ProWorld Technology Pvt. Ltd.',
      duration: 'June 2025 – August 2025',
      location: 'Internship',
      bullets: [
        'Built Django-based web applications, including UI development with HTML, CSS3, and Django templates.',
        'Engineered features for the AI-Based Energy Monitoring System and EcoCart e-commerce platform in an agile development team.',
        'Improved data handling, automated testing, debugging, and team Git workflows across 2 production deliverables.',
      ],
    },
    {
      id: 'exp-2',
      title: 'Client-Based Project: EngineerX',
      organization: 'AnaVruksha (Private Repository)',
      duration: 'Ongoing',
      location: 'Client Engineering',
      bullets: [
        'Developing an AI-powered engineering workspace applying multi-agent workflows to hardware motor-control and power subsystems.',
        'Collaborated directly with client stakeholders to translate engineering requirements into structured LLM agent tasks.',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'AI Multi-Agent Research & Engineering Workspace',
      techStack: 'Next.js, FastAPI, LangGraph, LangChain, Groq, PostgreSQL, Supabase pgvector',
      links: [
        {
          id: 'lnk-1',
          label: 'GitHub',
          url: 'https://github.com/RutujaDeshmukh29/AI-Multi-Agent-Research-Engineering-Workspace',
        },
      ],
      bullets: [
        'Built and deployed a multi-agent workspace with Research, Engineering, Planner, Critic, and QA Controller agents orchestrated via LangGraph and LangChain.',
        'Implemented task routing and persistent session memory through a FastAPI backend backed by PostgreSQL and Supabase pgvector.',
        'Developed a responsive Next.js SaaS interface with real-time SSE streaming and Zustand state management.',
      ],
    },
    {
      id: 'proj-2',
      title: 'AdaptEd AI: Adaptive Learning Platform',
      techStack: 'Next.js, TypeScript, FastAPI, PostgreSQL, ChromaDB, PyMuPDF, Gemini API',
      links: [
        {
          id: 'lnk-2',
          label: 'GitHub',
          url: 'https://github.com/RutujaDeshmukh29/Adaptive-AI',
        },
      ],
      bullets: [
        'Architected backend and AI pipelines in a 4-member team during the Tech Fusion 24H Hackathon 2026.',
        'Delivered adaptive quizzes, mastery tracking, and a RAG PDF tutor with page-level source citations via ChromaDB and Sentence Transformers.',
      ],
    },
    {
      id: 'proj-3',
      title: 'AI Learning Companion',
      techStack: 'Python, Streamlit, ChromaDB, PyMuPDF, Sentence Transformers, Groq',
      links: [
        {
          id: 'lnk-3',
          label: 'Live Demo',
          url: 'https://ai-learning-companion-study-assistanti.streamlit.app/',
        },
        {
          id: 'lnk-4',
          label: 'GitHub',
          url: 'https://github.com/RutujaDeshmukh29/AI-Learning-Companion-Study-Assistant',
        },
      ],
      bullets: [
        'Built and deployed a hybrid RAG study assistant supporting PDF uploads, 5 learning modes, weak-topic analytics, and Mermaid.js diagrams.',
      ],
    },
    {
      id: 'proj-4',
      title: 'AgroBot: AI-Powered Smart Robotic Lawn Mower',
      techStack: 'Python, Raspberry Pi, Node.js, IoT, Android Integration',
      links: [
        {
          id: 'lnk-5',
          label: 'GitHub',
          url: 'https://github.com/RutujaDeshmukh29/AI-Powered-Smart-Robotic-Lawn-Mower',
        },
        {
          id: 'lnk-6',
          label: 'Android App',
          url: 'https://github.com/RutujaDeshmukh29/AgroBot-Mower-Android-App',
        },
        {
          id: 'lnk-7',
          label: 'IJARCCE Paper',
          url: 'https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/',
        },
      ],
      bullets: [
        'Integrated Raspberry Pi control, GPS mission planning, obstacle alerts, and Android telemetry for an autonomous robotic mower.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.E. Artificial Intelligence & Data Science',
      institute: 'Mumbai Educational Trust (MET), MET League of Colleges',
      year: 'Expected 2029',
      score: '2nd Year Undergraduate',
    },
    {
      id: 'edu-2',
      degree: 'Diploma in Artificial Intelligence & Machine Learning',
      institute: 'K. K. Wagh Polytechnic, Nashik',
      year: 'Completed 2026',
      score: '89.76%',
    },
    {
      id: 'edu-3',
      degree: 'Secondary School Certificate (SSC)',
      institute: 'Shree Ram Vidhyalaya, Nashik',
      year: 'May 2023',
      score: '92.80%',
    },
  ],
  milestones: [
    {
      id: 'mile-1',
      title: 'Research Publication — IJARCCE',
      category: 'Publication',
      organizer: 'International Journal of Advanced Research in Computer & Communication Engineering',
      year: '2026',
      link: 'https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/',
      description: 'Published AgroBot AI-Powered Smart Robotic Lawn Mower research paper.',
    },
    {
      id: 'mile-2',
      title: 'Tech Fusion 24H Hackathon 2026',
      category: 'Hackathon',
      organizer: 'MET Bhujbal Knowledge City',
      year: 'Sept 2026',
      link: 'https://github.com/RutujaDeshmukh29/Adaptive-AI',
      description: '4-member team building Smart Education RAG platform; led backend & AI integration.',
    },
    {
      id: 'mile-3',
      title: 'Avishkar Research Competition 2026–27',
      category: 'Competition',
      organizer: 'Engineering & Technology Track',
      year: '2026',
      link: '',
      description: 'Presented research on AI-based early prediction of food spoilage risk using environmental parameters.',
    },
    {
      id: 'mile-4',
      title: 'First Prize — Debate Competition 2026',
      category: 'Award',
      organizer: 'MET Institute of Engineering',
      year: '2026',
      link: '',
      description: 'Awarded 1st place in institute-level technical & policy debate competition.',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Introduction to Generative AI',
      issuer: 'Google Cloud & Simplilearn',
      date: '2025',
      credentialUrl: '',
      pdfFileName: '',
      pdfId: '',
    },
    {
      id: 'cert-2',
      name: 'Build AI Agents using LangGraph',
      issuer: 'Simplilearn',
      date: '2026',
      credentialUrl: '',
      pdfFileName: '',
      pdfId: '',
    },
    {
      id: 'cert-3',
      name: 'AWS Academy Graduate — Cloud Foundations',
      issuer: 'Amazon Web Services',
      date: '2025',
      credentialUrl: '',
      pdfFileName: '',
      pdfId: '',
    },
    {
      id: 'cert-4',
      name: 'Database Management System & Big Data Analytics with Apache Spark',
      issuer: 'Infosys Springboard',
      date: '2025',
      credentialUrl: '',
      pdfFileName: '',
      pdfId: '',
    },
    {
      id: 'cert-5',
      name: 'Python Training',
      issuer: 'Spoken Tutorial, IIT Bombay',
      date: '2025',
      credentialUrl: '',
      pdfFileName: '',
      pdfId: '',
    },
  ],
};

export const FULLSTACK_SAMPLE_RESUME = {
  personal: {
    fullName: 'Aarav Kulkarni',
    role: 'Java Full-Stack & React Developer',
    email: 'aarav.kulkarni@example.dev',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    linkedin: 'https://linkedin.com/in/aarav-kulkarni',
    github: 'https://github.com/aarav-kulkarni',
    portfolio: 'https://aaravkulkarni.dev',
    profileImage: '',
    showProfileImage: false,
    summary:
      'Computer Science undergraduate specializing in Java, Spring Boot, REST APIs, and modern React interfaces. Built production-style full-stack web applications with PostgreSQL, JWT authentication, and automated testing, reducing API response latency by 38% across benchmarked workloads.',
  },
  skills: [
    'Java',
    'Spring Boot',
    'React',
    'JavaScript',
    'HTML5',
    'CSS3',
    'REST APIs',
    'PostgreSQL',
    'SQL',
    'Git',
    'Hibernate',
    'Maven',
    'Tailwind CSS',
  ],
  skillCategories: [],
  experience: [
    {
      id: 'exp-fs-1',
      title: 'Backend Engineering Intern',
      organization: 'FinGrid Labs',
      duration: 'May 2025 – July 2025',
      location: 'Bengaluru, India',
      bullets: [
        'Engineered 12 Spring Boot REST endpoints with JWT authentication and Hibernate ORM, serving 800+ daily test requests.',
        'Reduced SQL query latency by 35% through composite indexing and PostgreSQL query plan tuning.',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-fs-1',
      title: 'CampusFlow — Placement & Internship Portal',
      techStack: 'Java, Spring Boot, React, PostgreSQL, JWT, Maven',
      links: [
        { id: 'lnk-fs-1', label: 'GitHub', url: 'https://github.com/aarav-kulkarni/campusflow' },
        { id: 'lnk-fs-2', label: 'Live Demo', url: 'https://campusflow-demo.vercel.app' },
      ],
      bullets: [
        'Engineered 18 REST APIs using Spring Boot and Hibernate with role-based JWT authentication for 1,200+ student and recruiter profiles.',
        'Optimized PostgreSQL indexing and connection pooling, reducing average query latency by 42% under 300 concurrent requests.',
        'Built responsive React dashboard views with filterable application pipelines and real-time status notifications.',
      ],
    },
    {
      id: 'proj-fs-2',
      title: 'DevPulse — Real-Time CI/CD Build Monitor',
      techStack: 'React, JavaScript, Node.js, REST APIs, CSS3',
      links: [
        { id: 'lnk-fs-3', label: 'GitHub', url: 'https://github.com/aarav-kulkarni/devpulse' },
      ],
      bullets: [
        'Developed a single-page React analytics console tracking 45+ repository build pipelines with sub-second state updates.',
        'Implemented automated unit checks and reusable chart components, cutting dashboard bundle size by 28%.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-fs-1',
      degree: 'B.E. in Computer Science & Engineering',
      institute: 'RV Institute of Technology, Bengaluru',
      year: '2022 – 2026',
      score: '8.94 CGPA',
    },
  ],
  milestones: [
    {
      id: 'mile-fs-1',
      title: 'Smart India Hackathon Finalist',
      category: 'Hackathon',
      organizer: 'Ministry of Education, India',
      year: '2025',
      link: '',
      description: 'Top 5 national finalist out of 180+ regional student teams in Full-Stack Enterprise Track.',
    },
  ],
  certifications: [
    {
      id: 'cert-fs-1',
      name: 'Oracle Certified Foundations Associate — Java',
      issuer: 'Oracle',
      date: '2025',
      credentialUrl: '',
      pdfFileName: '',
      pdfId: '',
    },
    {
      id: 'cert-fs-2',
      name: 'Meta Front-End Developer Certificate',
      issuer: 'Coursera',
      date: '2025',
      credentialUrl: '',
      pdfFileName: '',
      pdfId: '',
    },
  ],
};

export const SAMPLE_JDS = [
  {
    id: 'ai-ds-engineer',
    label: 'AI & GenAI Engineer',
    text: `Role: AI & Generative AI Engineer

Build applied LLM workflows, retrieval pipelines (RAG), multi-agent systems, and full-stack AI interfaces.

Requirements:
- Strong programming foundation in Python, FastAPI, Django, and SQL.
- Hands-on experience with Generative AI, LLM Integration, RAG, LangChain, and LangGraph multi-agent orchestration.
- Experience with vector databases such as pgvector, ChromaDB, PostgreSQL, and Supabase.
- Frontend proficiency with Next.js, React, JavaScript, TypeScript, and Tailwind CSS for streaming AI UIs.
- Familiarity with Hugging Face, Sentence Transformers, Groq API, Gemini API, and Git version control.`,
  },
  {
    id: 'java-fullstack-intern',
    label: 'Java Full-Stack Intern',
    text: `Role: Java Full-Stack Developer Intern

We are looking for a motivated engineering intern to help build scalable backend services and modern web dashboards.

Required Skills & Responsibilities:
- Strong proficiency in Java, Object-Oriented Programming (OOP), and Data Structures.
- Experience building REST APIs using Spring Boot, Hibernate / JPA, and Maven.
- Hands-on frontend development with React, JavaScript, HTML5, and CSS3.
- Working knowledge of SQL and relational databases such as PostgreSQL or MySQL.
- Familiarity with JUnit, Docker, Git, and CI/CD pipelines for reliable deployments.
- Bonus: Exposure to Microservices, Redis caching, or AWS cloud services.`,
  },
  {
    id: 'react-frontend-dev',
    label: 'React Frontend Developer',
    text: `Role: React Frontend Developer

Join our product engineering team to craft accessible, high-performance web applications.

Requirements:
- Deep understanding of React, JavaScript (ES6+), TypeScript, HTML5, and CSS3.
- Experience with Vite, Tailwind CSS, State Management (Redux or Context API), and Responsive Design.
- Ability to integrate REST APIs and GraphQL endpoints with clean error handling and loading states.
- Experience writing frontend tests using Jest or Playwright and ensuring web Accessibility (WCAG).
- Strong debugging skills using Chrome DevTools and Git version control.`,
  },
];
