export const DEFAULT_TEMPLATE = 'executive'

export const SAMPLE_RESUME = {
  personal: {
    fullName: 'Aarav Kulkarni',
    role: 'Java Full-Stack & React Developer',
    email: 'aarav.kulkarni@example.dev',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    linkedin: 'https://linkedin.com/in/aarav-kulkarni',
    github: 'https://github.com/aarav-kulkarni',
    portfolio: 'https://aaravkulkarni.dev',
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
  projects: [
    {
      id: 'proj-1',
      title: 'CampusFlow — Placement & Internship Portal',
      techStack: 'Java, Spring Boot, React, PostgreSQL, JWT, Maven',
      link: 'https://github.com/aarav-kulkarni/campusflow',
      bullets: [
        'Engineered 18 REST APIs using Spring Boot and Hibernate with role-based JWT authentication for 1,200+ student and recruiter profiles.',
        'Optimized PostgreSQL indexing and connection pooling, reducing average query latency by 42% under 300 concurrent requests.',
        'Built responsive React dashboard views with filterable application pipelines and real-time status notifications.',
      ],
    },
    {
      id: 'proj-2',
      title: 'DevPulse — Real-Time CI/CD Build Monitor',
      techStack: 'React, JavaScript, Node.js, REST APIs, CSS3',
      link: 'https://github.com/aarav-kulkarni/devpulse',
      bullets: [
        'Developed a single-page React analytics console tracking 45+ repository build pipelines with sub-second state updates.',
        'Implemented automated unit checks and reusable chart components, cutting dashboard bundle size by 28%.',
      ],
    },
    {
      id: 'proj-3',
      title: 'NoteVault — Markdown Knowledge Workspace',
      techStack: 'React, Vite, JavaScript, LocalStorage',
      link: 'https://github.com/aarav-kulkarni/notevault',
      bullets: [
        'Created an offline-first note editor with instant full-text search across 500+ tagged technical snippets.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.E. in Computer Science & Engineering',
      institute: 'RV Institute of Technology, Bengaluru',
      year: '2022 – 2026',
      score: '8.94 CGPA',
    },
  ],
  certifications: [
    'Oracle Certified Foundations Associate — Java',
    'Meta Front-End Developer Certificate (Coursera)',
    'AWS Cloud Practitioner Essentials',
  ],
}

export const SAMPLE_JDS = [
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
  {
    id: 'ai-ds-engineer',
    label: 'AI & Data Science Engineer',
    text: `Role: AI & Data Science Engineer

Build applied machine learning workflows, retrieval pipelines, and analytical APIs.

Requirements:
- Strong programming foundation in Python and SQL for data preprocessing and feature engineering.
- Hands-on experience with Pandas, NumPy, Scikit-learn, and PyTorch or TensorFlow.
- Experience building Machine Learning, NLP, and LLM / RAG applications using FastAPI and vector search.
- Familiarity with Docker, Git, model evaluation metrics, and cloud deployment on AWS or GCP.
- Bonus: Experience with Power BI or Tableau for executive data visualization.`,
  },
]
