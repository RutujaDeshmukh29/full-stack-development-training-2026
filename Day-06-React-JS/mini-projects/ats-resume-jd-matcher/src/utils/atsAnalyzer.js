const KNOWN_TECH_TERMS = [
  // Multi-word terms first (matched before single words)
  { label: 'Generative AI', aliases: ['generative ai', 'genai', 'gen ai'] },
  { label: 'Multi-Agent Systems', aliases: ['multi-agent systems', 'multi-agent', 'ai agents', 'agentic'] },
  { label: 'Prompt Engineering', aliases: ['prompt engineering'] },
  { label: 'Semantic Search', aliases: ['semantic search'] },
  { label: 'Vector Embeddings', aliases: ['vector embeddings', 'embeddings', 'vector databases', 'vector search'] },
  { label: 'Sentence Transformers', aliases: ['sentence transformers'] },
  { label: 'Hugging Face', aliases: ['hugging face', 'huggingface'] },
  { label: 'Groq API', aliases: ['groq api', 'groq'] },
  { label: 'Gemini API', aliases: ['gemini api', 'google gemini api', 'gemini'] },
  { label: 'Spring Boot', aliases: ['spring boot', 'springboot'] },
  { label: 'REST APIs', aliases: ['rest apis', 'rest api', 'restful api', 'restful apis'] },
  { label: 'Tailwind CSS', aliases: ['tailwind css', 'tailwindcss', 'tailwind'] },
  { label: 'Data Structures', aliases: ['data structures', 'dsa'] },
  { label: 'System Design', aliases: ['system design'] },
  { label: 'Machine Learning', aliases: ['machine learning', 'ml'] },
  { label: 'Deep Learning', aliases: ['deep learning'] },
  { label: 'Computer Vision', aliases: ['computer vision'] },
  { label: 'State Management', aliases: ['state management'] },
  { label: 'Responsive Design', aliases: ['responsive design'] },
  { label: 'Unit Testing', aliases: ['unit testing', 'unit tests'] },
  { label: 'Chrome DevTools', aliases: ['chrome devtools', 'devtools'] },
  { label: 'Power BI', aliases: ['power bi'] },
  { label: 'Scikit-learn', aliases: ['scikit-learn', 'sklearn'] },
  { label: 'Next.js', aliases: ['next.js', 'nextjs'] },
  { label: 'Node.js', aliases: ['node.js', 'nodejs'] },
  { label: 'Express.js', aliases: ['express.js', 'expressjs', 'express'] },
  { label: 'React Native', aliases: ['react native'] },
  { label: 'CI/CD', aliases: ['ci/cd', 'cicd'] },
  { label: 'C++', aliases: ['c++'] },
  { label: 'C#', aliases: ['c#'] },
  { label: '.NET', aliases: ['.net', 'dotnet'] },

  // Single-token technologies & role keywords
  { label: 'Java', aliases: ['java'] },
  { label: 'JavaScript', aliases: ['javascript', 'es6+', 'es6'] },
  { label: 'TypeScript', aliases: ['typescript'] },
  { label: 'React', aliases: ['react', 'reactjs', 'react.js'] },
  { label: 'Python', aliases: ['python'] },
  { label: 'HTML5', aliases: ['html5', 'html'] },
  { label: 'CSS3', aliases: ['css3', 'css'] },
  { label: 'PostgreSQL', aliases: ['postgresql', 'postgres'] },
  { label: 'Supabase', aliases: ['supabase'] },
  { label: 'pgvector', aliases: ['pgvector'] },
  { label: 'ChromaDB', aliases: ['chromadb', 'chroma'] },
  { label: 'SQLite', aliases: ['sqlite'] },
  { label: 'MySQL', aliases: ['mysql'] },
  { label: 'MongoDB', aliases: ['mongodb', 'mongo'] },
  { label: 'SQL', aliases: ['sql'] },
  { label: 'Hibernate', aliases: ['hibernate'] },
  { label: 'JPA', aliases: ['jpa'] },
  { label: 'Maven', aliases: ['maven'] },
  { label: 'Gradle', aliases: ['gradle'] },
  { label: 'JUnit', aliases: ['junit'] },
  { label: 'Microservices', aliases: ['microservices', 'microservice'] },
  { label: 'Docker', aliases: ['docker'] },
  { label: 'Kubernetes', aliases: ['kubernetes', 'k8s'] },
  { label: 'Git', aliases: ['git'] },
  { label: 'AWS', aliases: ['aws'] },
  { label: 'GCP', aliases: ['gcp'] },
  { label: 'Azure', aliases: ['azure'] },
  { label: 'Redis', aliases: ['redis'] },
  { label: 'Kafka', aliases: ['kafka'] },
  { label: 'GraphQL', aliases: ['graphql'] },
  { label: 'Redux', aliases: ['redux'] },
  { label: 'Vite', aliases: ['vite'] },
  { label: 'Webpack', aliases: ['webpack'] },
  { label: 'Jest', aliases: ['jest'] },
  { label: 'Playwright', aliases: ['playwright'] },
  { label: 'Cypress', aliases: ['cypress'] },
  { label: 'Accessibility', aliases: ['accessibility', 'wcag', 'a11y'] },
  { label: 'OOP', aliases: ['oop', 'object-oriented programming', 'object oriented programming'] },
  { label: 'JWT', aliases: ['jwt'] },
  { label: 'OAuth', aliases: ['oauth', 'oauth2'] },
  { label: 'FastAPI', aliases: ['fastapi'] },
  { label: 'Django', aliases: ['django'] },
  { label: 'Flask', aliases: ['flask'] },
  { label: 'Pandas', aliases: ['pandas'] },
  { label: 'NumPy', aliases: ['numpy'] },
  { label: 'PyTorch', aliases: ['pytorch'] },
  { label: 'TensorFlow', aliases: ['tensorflow'] },
  { label: 'NLP', aliases: ['nlp'] },
  { label: 'LLM', aliases: ['llm', 'llms', 'llm integration'] },
  { label: 'RAG', aliases: ['rag', 'retrieval'] },
  { label: 'LangChain', aliases: ['langchain'] },
  { label: 'LangGraph', aliases: ['langgraph'] },
  { label: 'PyMuPDF', aliases: ['pymupdf', 'fitz'] },
  { label: 'Streamlit', aliases: ['streamlit'] },
  { label: 'Tableau', aliases: ['tableau'] },
  { label: 'Firebase', aliases: ['firebase'] },
  { label: 'Linux', aliases: ['linux'] },
  { label: 'Vercel', aliases: ['vercel'] },
  { label: 'Prisma', aliases: ['prisma'] },
  { label: 'Angular', aliases: ['angular'] },
  { label: 'Vue', aliases: ['vue', 'vue.js', 'vuejs'] },
  { label: 'Go', aliases: ['golang'] },
  { label: 'Rust', aliases: ['rust'] },
  { label: 'Spark', aliases: ['spark', 'pyspark'] },
  { label: 'Airflow', aliases: ['airflow'] },
  { label: 'Agile', aliases: ['agile', 'scrum'] },
]

const ACTION_VERBS = new Set([
  'accelerated',
  'achieved',
  'architected',
  'automated',
  'built',
  'collaborated',
  'configured',
  'consolidated',
  'containerized',
  'created',
  'decreased',
  'delivered',
  'deployed',
  'designed',
  'developed',
  'devised',
  'engineered',
  'enhanced',
  'established',
  'evaluated',
  'executed',
  'expanded',
  'generated',
  'implemented',
  'improved',
  'increased',
  'indexed',
  'integrated',
  'launched',
  'led',
  'maintained',
  'mentored',
  'migrated',
  'modeled',
  'modernized',
  'monitored',
  'optimized',
  'orchestrated',
  'parsed',
  'pioneered',
  'published',
  'rearchitected',
  'reduced',
  'refactored',
  'resolved',
  'scaled',
  'secured',
  'shipped',
  'simplified',
  'spearheaded',
  'standardized',
  'streamlined',
  'structured',
  'tested',
  'trained',
  'transformed',
  'tuned',
  'unified',
  'validated',
  'visualized',
])

const STOP_WORDS = new Set([
  'a',
  'ability',
  'about',
  'across',
  'all',
  'an',
  'and',
  'any',
  'application',
  'applications',
  'applied',
  'are',
  'as',
  'at',
  'be',
  'bonus',
  'build',
  'building',
  'by',
  'candidate',
  'clean',
  'cloud',
  'code',
  'company',
  'craft',
  'data',
  'databases',
  'deep',
  'degree',
  'deployment',
  'deployments',
  'develop',
  'developer',
  'development',
  'end',
  'engineer',
  'engineering',
  'ensuring',
  'error',
  'excellent',
  'executive',
  'experience',
  'exposure',
  'familiarity',
  'feature',
  'features',
  'for',
  'foundation',
  'from',
  'front',
  'frontend',
  'full',
  'good',
  'handling',
  'hands',
  'help',
  'high',
  'in',
  'integrate',
  'interfaces',
  'intern',
  'internship',
  'into',
  'is',
  'join',
  'knowledge',
  'loading',
  'looking',
  'minimum',
  'modern',
  'motivated',
  'must',
  'new',
  'of',
  'on',
  'or',
  'our',
  'performance',
  'pipelines',
  'plus',
  'preferred',
  'product',
  'proficiency',
  'programming',
  'relational',
  'reliable',
  'required',
  'requirements',
  'responsibilities',
  'role',
  'scalable',
  'search',
  'services',
  'skills',
  'stack',
  'states',
  'strong',
  'such',
  'team',
  'technical',
  'technologies',
  'testing',
  'tests',
  'the',
  'their',
  'to',
  'understanding',
  'using',
  'version',
  'visualization',
  'web',
  'with',
  'work',
  'working',
  'workflows',
  'writing',
  'years',
  'you',
  'your',
])

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function containsTerm(text, alias) {
  if (!text || !alias) return false
  const escaped = escapeRegex(alias.toLowerCase())
  const leading = alias.startsWith('.') ? '(^|[^a-z0-9+#])' : '(^|[^a-z0-9+#.])'
  const trailing = '(?=$|[^a-z0-9+#.]|\\.(?=$|\\s|[,;:!?)]))'
  const pattern = new RegExp(`${leading}${escaped}${trailing}`, 'i')
  return pattern.test(text)
}

function extractJdKeywords(jobDescription) {
  if (!jobDescription || !jobDescription.trim()) {
    return []
  }

  const found = []
  const seenLabels = new Set()
  const coveredSubTokens = new Set()

  for (const term of KNOWN_TECH_TERMS) {
    const matched = term.aliases.some((alias) => containsTerm(jobDescription, alias))
    if (matched && !seenLabels.has(term.label.toLowerCase())) {
      seenLabels.add(term.label.toLowerCase())
      found.push(term)
      for (const part of term.label.toLowerCase().split(/[\s/]+/)) {
        coveredSubTokens.add(part)
        if (part.endsWith('s') && part.length > 3) {
          coveredSubTokens.add(part.slice(0, -1))
        }
      }
    }
  }

  // Fallback: pick up any domain/tech tokens that look like acronyms, camelCase, or dotted/hyphenated tech names
  const rawTokens = jobDescription.match(/\b[A-Za-z][A-Za-z0-9.+#/-]{1,24}\b/g) || []
  for (const raw of rawTokens) {
    const cleaned = raw.replace(/^[./-]+|[.,:;!?()]+$/g, '')
    const lower = cleaned.toLowerCase()
    if (!cleaned || cleaned.length < 2 || STOP_WORDS.has(lower)) continue
    if (coveredSubTokens.has(lower)) continue

    const alreadyCovered = found.some(
      (item) =>
        item.label.toLowerCase() === lower ||
        item.aliases.some((alias) => alias.toLowerCase() === lower),
    )
    if (alreadyCovered) continue

    const isAcronym = /^[A-Z0-9]{2,8}$/.test(cleaned)
    const isMixedTech = /[a-z][A-Z]|[0-9]|\.|#|\+/.test(cleaned)
    if ((isAcronym || isMixedTech) && !seenLabels.has(lower)) {
      seenLabels.add(lower)
      found.push({ label: cleaned, aliases: [lower] })
    }
  }

  return found
}

function buildResumeSearchText(resumeData) {
  const personal = resumeData?.personal || {}
  const skills = Array.isArray(resumeData?.skills) ? resumeData.skills : []
  const skillCategories = Array.isArray(resumeData?.skillCategories) ? resumeData.skillCategories : []
  const experience = Array.isArray(resumeData?.experience) ? resumeData.experience : []
  const projects = Array.isArray(resumeData?.projects) ? resumeData.projects : []
  const milestones = Array.isArray(resumeData?.milestones) ? resumeData.milestones : []
  const certifications = Array.isArray(resumeData?.certifications) ? resumeData.certifications : []

  const categoryTokens = skillCategories.flatMap((group) =>
    String(group?.items || '')
      .split(',')
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean),
  )

  const parts = [
    personal.role || '',
    personal.summary || '',
    ...skills,
    ...skillCategories.flatMap((group) => [group?.category || '', group?.items || '']),
    ...experience.flatMap((exp) => [
      exp?.title || '',
      exp?.organization || '',
      ...(Array.isArray(exp?.bullets) ? exp.bullets : []),
    ]),
    ...projects.flatMap((project) => [
      project?.title || '',
      project?.techStack || '',
      ...(Array.isArray(project?.bullets) ? project.bullets : []),
    ]),
    ...milestones.flatMap((mile) => [
      mile?.title || '',
      mile?.category || '',
      mile?.organizer || '',
      mile?.description || '',
    ]),
    ...certifications.map((cert) =>
      typeof cert === 'string' ? cert : `${cert?.name || ''} ${cert?.issuer || ''}`,
    ),
  ]

  return {
    combinedText: parts.filter(Boolean).join(' \n '),
    skillsLower: new Set([
      ...skills.map((s) => String(s).trim().toLowerCase()).filter(Boolean),
      ...categoryTokens,
    ]),
  }
}

function evaluateBullet(projectTitle, bulletText) {
  const trimmed = String(bulletText || '').trim()
  const firstWord = trimmed.split(/\s+/)[0]?.replace(/[^a-zA-Z]/g, '').toLowerCase() || ''
  const hasActionVerb = ACTION_VERBS.has(firstWord)

  const hasMetric =
    /\d+(?:\.\d+)?\s*(?:%|x|ms|s|sec|secs|min|mins|hr|hrs|k|m|b|\+|users|requests|rps|queries|records|rows|endpoints|tests|coverage|accuracy|latency|fps|mb|gb|tb|students|clients|orders|pipelines|profiles|snippets)/i.test(
      trimmed,
    ) ||
    /\$\d+/.test(trimmed) ||
    /\b\d+(?:\.\d+)?%/.test(trimmed) ||
    /\b\d+\+/.test(trimmed)

  let suggestion = 'Strong impact bullet with an action verb and measurable outcome.'
  if (!hasActionVerb && !hasMetric) {
    suggestion =
      'Start with a strong action verb (e.g., Engineered, Built, Optimized) and add a measurable metric (%, ms, or scale).'
  } else if (!hasActionVerb) {
    suggestion =
      'Begin with a strong action verb (e.g., Architected, Automated, Reduced) instead of passive phrasing.'
  } else if (!hasMetric) {
    suggestion =
      'Add a quantifiable impact metric (e.g., 35% faster latency, 500+ users, or 95% test coverage).'
  }

  return {
    projectTitle: projectTitle || 'Untitled Project',
    bullet: trimmed,
    hasActionVerb,
    hasMetric,
    suggestion,
  }
}

function buildCompletenessChecks(resumeData) {
  const personal = resumeData?.personal || {}
  const skills = Array.isArray(resumeData?.skills)
    ? resumeData.skills.filter((s) => String(s || '').trim().length > 0)
    : []
  const skillCategories = Array.isArray(resumeData?.skillCategories)
    ? resumeData.skillCategories.filter((g) => String(g?.items || '').trim().length > 0)
    : []
  const experience = Array.isArray(resumeData?.experience)
    ? resumeData.experience.filter(
        (exp) =>
          String(exp?.title || '').trim().length > 0 &&
          Array.isArray(exp?.bullets) &&
          exp.bullets.some((b) => String(b || '').trim().length > 0),
      )
    : []
  const projects = Array.isArray(resumeData?.projects) ? resumeData.projects : []
  const projectsWithBullets = projects.filter(
    (p) =>
      String(p?.title || '').trim().length > 0 &&
      Array.isArray(p?.bullets) &&
      p.bullets.some((b) => String(b || '').trim().length > 0),
  )
  const education = Array.isArray(resumeData?.education)
    ? resumeData.education.filter(
        (e) =>
          String(e?.degree || '').trim().length > 0 &&
          String(e?.institute || '').trim().length > 0,
      )
    : []
  const milestones = Array.isArray(resumeData?.milestones)
    ? resumeData.milestones.filter((m) => String(m?.title || '').trim().length > 0)
    : []
  const certifications = Array.isArray(resumeData?.certifications)
    ? resumeData.certifications.filter((c) =>
        typeof c === 'string' ? c.trim().length > 0 : String(c?.name || '').trim().length > 0,
      )
    : []

  return [
    {
      label: 'Full name & target role filled',
      passed:
        String(personal.fullName || '').trim().length > 1 &&
        String(personal.role || '').trim().length > 1,
    },
    {
      label: 'Contact email & phone included',
      passed:
        String(personal.email || '').trim().includes('@') &&
        String(personal.phone || '').trim().length >= 7,
    },
    {
      label: 'LinkedIn or GitHub profile linked',
      passed:
        String(personal.linkedin || '').trim().length > 5 ||
        String(personal.github || '').trim().length > 5,
    },
    {
      label: 'Professional summary (30+ chars)',
      passed: String(personal.summary || '').trim().length >= 30,
    },
    {
      label: 'At least 5 core skills listed',
      passed: skills.length >= 5 || skillCategories.length >= 2,
    },
    {
      label: 'Experience or internship section filled',
      passed: experience.length >= 1,
    },
    {
      label: 'At least 2 projects with impact bullets',
      passed: projectsWithBullets.length >= 2,
    },
    {
      label: 'Education details completed',
      passed: education.length >= 1,
    },
    {
      label: 'Milestones or certifications added',
      passed: milestones.length >= 1 || certifications.length >= 1,
    },
  ]
}

export function analyzeAts(resumeData, jobDescription) {
  const extractedTerms = extractJdKeywords(jobDescription)
  const { combinedText, skillsLower } = buildResumeSearchText(resumeData)

  const matchedKeywords = []
  const missingKeywords = []

  for (const term of extractedTerms) {
    const isMatched =
      skillsLower.has(term.label.toLowerCase()) ||
      term.aliases.some((alias) => skillsLower.has(alias.toLowerCase()) || containsTerm(combinedText, alias))

    if (isMatched) {
      matchedKeywords.push(term.label)
    } else {
      missingKeywords.push(term.label)
    }
  }

  const keywordScore =
    extractedTerms.length > 0
      ? Math.round((matchedKeywords.length / extractedTerms.length) * 100)
      : 0

  const experience = Array.isArray(resumeData?.experience) ? resumeData.experience : []
  const projects = Array.isArray(resumeData?.projects) ? resumeData.projects : []
  const bulletFeedback = []
  for (const exp of experience) {
    const bullets = Array.isArray(exp?.bullets) ? exp.bullets : []
    for (const bullet of bullets) {
      if (String(bullet || '').trim()) {
        bulletFeedback.push(evaluateBullet(exp.title || exp.organization || 'Experience', bullet))
      }
    }
  }
  for (const project of projects) {
    const bullets = Array.isArray(project?.bullets) ? project.bullets : []
    for (const bullet of bullets) {
      if (String(bullet || '').trim()) {
        bulletFeedback.push(evaluateBullet(project.title, bullet))
      }
    }
  }

  const bulletQualityScore =
    bulletFeedback.length > 0
      ? Math.round(
          (bulletFeedback.reduce(
            (sum, item) => sum + (item.hasActionVerb ? 0.5 : 0) + (item.hasMetric ? 0.5 : 0),
            0,
          ) /
            bulletFeedback.length) *
            100,
        )
      : 0

  const completenessChecks = buildCompletenessChecks(resumeData)
  const passedChecks = completenessChecks.filter((c) => c.passed).length
  const completenessScore =
    completenessChecks.length > 0
      ? Math.round((passedChecks / completenessChecks.length) * 100)
      : 0

  const rawScore =
    extractedTerms.length > 0
      ? keywordScore * 0.55 + completenessScore * 0.25 + bulletQualityScore * 0.2
      : completenessScore * 0.55 + bulletQualityScore * 0.45

  const score = Math.max(0, Math.min(100, Math.round(rawScore)))

  return {
    score,
    keywordScore,
    matchedKeywords,
    missingKeywords,
    bulletFeedback,
    completenessChecks,
  }
}
