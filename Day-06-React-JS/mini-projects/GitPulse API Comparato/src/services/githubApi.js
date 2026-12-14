const GITHUB_API_BASE = 'https://api.github.com';
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;
const CACHE_TTL_MS = 30 * 60 * 1000;
const BUNDLE_CACHE_PREFIX = 'gitpulse_cache_bundle_v1_';
const ACTIVITY_CACHE_PREFIX = 'gitpulse_cache_activity_v1_';
const REPO_CACHE_PREFIX = 'gitpulse_cache_repo_v1_';
const USER_TOKEN_KEY = 'gitpulse_user_token_v1';

let proxyState = 'unknown'; // 'unknown' | 'available' | 'unavailable'

export function getStoredGithubToken() {
  try {
    if (typeof localStorage === 'undefined') return '';
    return String(localStorage.getItem(USER_TOKEN_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function setStoredGithubToken(token) {
  try {
    if (typeof localStorage === 'undefined') return;
    const clean = String(token || '').trim();
    if (clean) {
      localStorage.setItem(USER_TOKEN_KEY, clean);
    } else {
      localStorage.removeItem(USER_TOKEN_KEY);
    }
  } catch {
    // Ignore private browsing or storage errors
  }
}

export function getApiTransportInfo() {
  return {
    proxyState,
    hasLocalToken: Boolean(getStoredGithubToken()),
  };
}

function readPersistentCache(prefix, key) {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(`${prefix}${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.timestamp) return null;
    if (Date.now() - Number(parsed.timestamp) > CACHE_TTL_MS) {
      localStorage.removeItem(`${prefix}${key}`);
      return null;
    }
    return parsed.data || null;
  } catch {
    return null;
  }
}

function writePersistentCache(prefix, key, data) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(
      `${prefix}${key}`,
      JSON.stringify({ timestamp: Date.now(), data }),
    );
  } catch {
    // Ignore storage quota errors
  }
}

async function githubFetch(apiPath, { signal, raw = false } = {}) {
  const cleanPath = String(apiPath || '').replace(/^\/+/, '');
  const canTryProxy =
    typeof window !== 'undefined' &&
    window.location?.protocol?.startsWith('http') &&
    proxyState !== 'unavailable';

  if (canTryProxy) {
    try {
      const proxyUrl = `/api/github?path=${encodeURIComponent(cleanPath)}${raw ? '&raw=1' : ''}`;
      const proxyRes = await fetch(proxyUrl, { signal });
      const contentType = proxyRes.headers?.get?.('content-type') || '';
      const hasProxyHeader = proxyRes.headers?.get?.('x-gitpulse-proxy') === 'vercel';

      // Vite local dev/preview serves index.html (text/html) or 404 when /api/github isn't mounted
      if (proxyRes.status !== 404 && !contentType.includes('text/html')) {
        if (hasProxyHeader || contentType.includes('application/json') || raw) {
          proxyState = 'available';
          return proxyRes;
        }
      }
      proxyState = 'unavailable';
    } catch (err) {
      if (err?.name === 'AbortError') throw err;
      proxyState = 'unavailable';
    }
  }

  const headers = {
    Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
  };
  const userToken = getStoredGithubToken();
  if (userToken) {
    headers.Authorization = `Bearer ${userToken}`;
  }

  return fetch(`${GITHUB_API_BASE}/${cleanPath}`, { signal, headers });
}

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  Go: '#00add8',
  Rust: '#dea584',
  Ruby: '#701516',
  PHP: '#4f5d95',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Shell: '#89e051',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Dart: '#00b4ab',
  Scala: '#c22d40',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Lua: '#000080',
  'Jupyter Notebook': '#da5b0b',
  Dockerfile: '#384d54',
  Makefile: '#427819',
  MDX: '#fcb32c',
  SQL: '#e38c00',
  Assembly: '#6e4c13',
};

const FALLBACK_COLORS = [
  '#22d3ee',
  '#34d399',
  '#a78bfa',
  '#fb7185',
  '#fbbf24',
  '#60a5fa',
];

const ARCHETYPE_RULES = [
  {
    label: 'AI / ML & Data',
    languages: ['Jupyter Notebook', 'R', 'Julia'],
    keywords: [
      'machine-learning',
      'deep-learning',
      'scikit-learn',
      'tensorflow',
      'pytorch',
      'keras',
      'nlp',
      'llm',
      'neural',
      'classifier',
      'data-science',
      'pandas',
      'numpy',
      'tf-idf',
      'rag',
      'embedding',
      'dataset',
      'ai',
      'ml',
    ],
  },
  {
    label: 'Docs & Learning',
    languages: ['MDX', 'Markdown'],
    keywords: [
      'awesome',
      'curated-list',
      'glossary',
      'dsa',
      'algorithms',
      'learning',
      'tutorial',
      'guide',
      'cheatsheet',
      'starter-template',
      'resources',
      'documentation',
      'interview',
      'notes',
      'writing',
    ],
  },
  {
    label: 'Systems / Backend',
    languages: ['C', 'C++', 'Rust', 'Go', 'Assembly', 'Zig'],
    keywords: [
      'kernel',
      'linux',
      'operating-system',
      'distributed-systems',
      'message-queue',
      'spring-boot',
      'backend',
      'server',
      'database',
      'mysql',
      'postgres',
      'redis',
      'jwt',
      'microservice',
      'hardware',
      'kicad',
      'embedded',
      'benchmark',
      'cpu',
      'tlb',
      'signals',
      'golang',
      'diving',
    ],
  },
  {
    label: 'Full-Stack / Web Apps',
    languages: ['HTML', 'CSS', 'SCSS', 'Vue', 'Svelte'],
    keywords: [
      'react',
      'nextjs',
      'next-js',
      'vue',
      'svelte',
      'angular',
      'vite',
      'tailwind',
      'fullstack',
      'full-stack',
      'webapp',
      'web-app',
      'portal',
      'dashboard',
      'resume-builder',
      'ats',
      'telemetry',
      'comparator',
      'blog',
      'frontend',
      'ui',
    ],
  },
  {
    label: 'Libraries & Tooling',
    languages: ['TypeScript', 'Shell', 'Swift', 'Makefile', 'Dockerfile', 'Lua'],
    keywords: [
      'cli',
      'library',
      'package',
      'sdk',
      'utility',
      'utilities',
      'types',
      'http-client',
      'fetch',
      'spinner',
      'terminal',
      'readline',
      'parser',
      'version-manager',
      'git',
      'dx',
      'hmr',
      'schema',
      'json',
      'templates',
      'plugin',
      'converter',
      'editor',
      'strings',
      'data-structures',
      'radix-tree',
      'bot',
      'progress-bar',
      'wrapper',
      'drag-and-drop',
      'state-management',
      'redux',
    ],
  },
];

/**
 * Resolve a consistent GitHub-style hex color for a programming language.
 */
export function getLanguageColor(language) {
  if (!language) return '#94a3b8';
  if (LANGUAGE_COLORS[language]) return LANGUAGE_COLORS[language];

  let hash = 0;
  for (let i = 0; i < language.length; i += 1) {
    hash = (hash * 31 + language.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_COLORS[hash % FALLBACK_COLORS.length];
}

function classifyRepoArchetype(repo) {
  const name = String(repo?.name || '').toLowerCase();
  const desc = String(repo?.description || '').toLowerCase();
  const topics = Array.isArray(repo?.topics)
    ? repo.topics.map((t) => String(t).toLowerCase())
    : [];
  const language = String(repo?.language || '');
  const haystack = `${name} ${desc} ${topics.join(' ')}`;

  const hasKeyword = (kw) => {
    if (topics.includes(kw)) return true;
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
    return regex.test(haystack);
  };

  let bestLabel = null;
  let bestScore = 0;

  for (const rule of ARCHETYPE_RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (hasKeyword(kw)) {
        score += topics.includes(kw) ? 3 : 2;
      }
    }
    if (language && rule.languages.includes(language)) {
      score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestLabel = rule.label;
    }
  }

  if (bestLabel) return bestLabel;
  if (language === 'Python') return 'AI / ML & Data';
  if (language === 'Java') return 'Systems / Backend';
  if (language === 'JavaScript') return 'Full-Stack / Web Apps';
  return 'Libraries & Tooling';
}

function computeProjectArchetypes(repos) {
  if (!Array.isArray(repos) || repos.length === 0) return [];

  const counts = new Map();
  let total = 0;

  for (const repo of repos) {
    if (!repo || typeof repo !== 'object') continue;
    const label = classifyRepoArchetype(repo);
    counts.set(label, (counts.get(label) || 0) + 1);
    total += 1;
  }

  if (total === 0) return [];

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([label, count]) => ({
      label,
      count,
      percent: Math.round((count / total) * 100),
    }));
}

/**
 * Compute aggregate telemetry stats and a 0..100 Impact Score from a GitHub
 * user profile and repository array.
 */
export function computeDeveloperStats(profile, repos) {
  const safeProfile = profile && typeof profile === 'object' ? profile : {};
  const safeRepos = Array.isArray(repos) ? repos : [];

  let totalStars = 0;
  let totalForks = 0;
  let originalCount = 0;
  let forkedCount = 0;
  let totalLangRepos = 0;
  let topRepo = null;
  const langCounts = new Map();

  for (const repo of safeRepos) {
    if (!repo || typeof repo !== 'object') continue;

    const stars = Number(repo.stargazers_count) || 0;
    const forks = Number(repo.forks_count) || 0;
    const isFork = Boolean(repo.fork);

    totalStars += stars;
    totalForks += forks;

    if (isFork) {
      forkedCount += 1;
    } else {
      originalCount += 1;
    }

    if (repo.language) {
      totalLangRepos += 1;
      langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
    }

    if (!topRepo) {
      topRepo = repo;
    } else {
      const topStars = Number(topRepo.stargazers_count) || 0;
      const topForks = Number(topRepo.forks_count) || 0;
      if (
        stars > topStars ||
        (stars === topStars && !isFork && Boolean(topRepo.fork)) ||
        (stars === topStars && isFork === Boolean(topRepo.fork) && forks > topForks)
      ) {
        topRepo = repo;
      }
    }
  }

  const topLanguages = Array.from(langCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      percent: totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0,
      color: getLanguageColor(name),
    }));

  const followers = Number(safeProfile.followers) || 0;
  const publicRepos = Number(safeProfile.public_repos) || safeRepos.length;

  const followerPoints = Math.min(30, Math.log10(followers + 1) * 6);
  const starPoints = Math.min(35, Math.log10(totalStars + 1) * 6.5);
  const forkPoints = Math.min(15, Math.log10(totalForks + 1) * 3.2);
  const originalPoints = Math.min(12, Math.sqrt(originalCount) * 2.2);
  const volumePoints = Math.min(8, Math.sqrt(publicRepos) * 1.1);

  const rawScore = followerPoints + starPoints + forkPoints + originalPoints + volumePoints;
  const score = Math.max(0, Math.min(100, Math.round(rawScore)));
  const projectArchetypes = computeProjectArchetypes(safeRepos);

  return {
    totalStars,
    totalForks,
    originalCount,
    forkedCount,
    topLanguages,
    topRepo,
    score,
    projectArchetypes,
  };
}

function formatEventHighlight(event) {
  if (!event || typeof event !== 'object') return null;
  const repoName = event.repo?.name || 'repository';

  switch (event.type) {
    case 'PushEvent': {
      const commitCount =
        Number(event.payload?.size) ||
        (Array.isArray(event.payload?.commits) ? event.payload.commits.length : 1);
      const noun = commitCount === 1 ? 'commit' : 'commits';
      return `Pushed ${commitCount} ${noun} to ${repoName}`;
    }
    case 'PullRequestEvent': {
      const action = event.payload?.action || 'updated';
      return `${action.charAt(0).toUpperCase() + action.slice(1)} pull request in ${repoName}`;
    }
    case 'ReleaseEvent': {
      const tag = event.payload?.release?.tag_name;
      return tag ? `Published release ${tag} for ${repoName}` : `Published release for ${repoName}`;
    }
    case 'CreateEvent': {
      const refType = event.payload?.ref_type || 'branch';
      return `Created ${refType} in ${repoName}`;
    }
    case 'IssuesEvent': {
      const action = event.payload?.action || 'updated';
      return `${action.charAt(0).toUpperCase() + action.slice(1)} issue in ${repoName}`;
    }
    default:
      return null;
  }
}

/**
 * Summarize recent GitHub public events and repository freshness into a
 * recruiter-friendly activity telemetry block.
 */
export function buildActivitySummary(events, repos, referenceTimeMs = Date.now()) {
  const safeEvents = Array.isArray(events) ? events : [];
  const safeRepos = Array.isArray(repos) ? repos : [];
  const cutoffMs = referenceTimeMs - NINETY_DAYS_MS;

  let recentPushCount = 0;
  let recentCommitCount = 0;
  let latestPushMs = 0;
  let latestPushDate = null;
  const activeRepoNames = new Set();
  const recentHighlights = [];

  for (const ev of safeEvents) {
    if (!ev || typeof ev !== 'object') continue;
    const evMs = ev.created_at ? Date.parse(ev.created_at) : NaN;
    const repoName = ev.repo?.name ? String(ev.repo.name).toLowerCase() : '';

    if (repoName && (!Number.isFinite(evMs) || evMs >= cutoffMs)) {
      activeRepoNames.add(repoName);
    }

    if (ev.type === 'PushEvent') {
      recentPushCount += 1;
      const commitsInPush =
        Number(ev.payload?.size) ||
        (Array.isArray(ev.payload?.commits) ? ev.payload.commits.length : 1);
      recentCommitCount += Math.max(1, commitsInPush);

      if (Number.isFinite(evMs) && evMs > latestPushMs) {
        latestPushMs = evMs;
        latestPushDate = ev.created_at;
      }
    }

    if (recentHighlights.length < 5) {
      const highlight = formatEventHighlight(ev);
      if (highlight && !recentHighlights.includes(highlight)) {
        recentHighlights.push(highlight);
      }
    }
  }

  for (const repo of safeRepos) {
    if (!repo || typeof repo !== 'object') continue;
    const dateStr = repo.pushed_at || repo.updated_at;
    if (!dateStr) continue;
    const ms = Date.parse(dateStr);
    if (!Number.isFinite(ms)) continue;

    if (ms >= cutoffMs) {
      const key = String(repo.full_name || repo.name || '').toLowerCase();
      if (key) activeRepoNames.add(key);
    }

    if (ms > latestPushMs) {
      latestPushMs = ms;
      latestPushDate = dateStr;
    }
  }

  if (recentHighlights.length === 0 && safeRepos.length > 0) {
    const sortedRepos = [...safeRepos]
      .filter((r) => r && (r.pushed_at || r.updated_at))
      .sort((a, b) => Date.parse(b.pushed_at || b.updated_at) - Date.parse(a.pushed_at || a.updated_at))
      .slice(0, 4);
    for (const repo of sortedRepos) {
      const stamp = String(repo.pushed_at || repo.updated_at).slice(0, 10);
      recentHighlights.push(`Updated ${repo.full_name || repo.name} (${stamp})`);
    }
  }

  const activeRepos90d = activeRepoNames.size;

  let activityLevel = 'Quiet';
  if (recentCommitCount >= 15 || recentPushCount >= 8 || activeRepos90d >= 5) {
    activityLevel = 'Highly Active';
  } else if (recentCommitCount >= 6 || recentPushCount >= 3 || activeRepos90d >= 3) {
    activityLevel = 'Consistent';
  } else if (recentCommitCount >= 1 || recentPushCount >= 1 || activeRepos90d >= 1) {
    activityLevel = 'Moderate';
  }

  return {
    recentPushCount,
    recentCommitCount,
    activeRepos90d,
    activityLevel,
    latestPushDate,
    recentHighlights,
  };
}

function buildApiError(response, username) {
  const status = response.status;
  const remaining = response.headers?.get?.('x-ratelimit-remaining');

  if (status === 403 || status === 429 || remaining === '0') {
    const err = new Error(
      'GitHub API rate limit reached. Switch to Offline Demo Snapshots or try again shortly.',
    );
    err.isRateLimit = true;
    err.status = status;
    return err;
  }

  if (status === 404) {
    const err = new Error(`GitHub user "${username}" was not found (404).`);
    err.isNotFound = true;
    err.status = 404;
    return err;
  }

  const err = new Error(`GitHub API returned HTTP ${status} for "${username}".`);
  err.status = status;
  return err;
}

const sessionBundleCache = new Map();

async function fetchViaLiveSearchApi(cleanUsername, signal) {
  const encodedQuery = encodeURIComponent(`user:${cleanUsername}`);
  const [userSearchRes, repoSearchRes] = await Promise.all([
    githubFetch(`search/users?q=${encodedQuery}&per_page=5`, { signal }),
    githubFetch(`search/repositories?q=${encodedQuery}&per_page=100&sort=stars`, { signal }),
  ]);

  if (!userSearchRes.ok || !repoSearchRes.ok) {
    return null;
  }

  const [userSearchData, repoSearchData] = await Promise.all([
    userSearchRes.json(),
    repoSearchRes.json(),
  ]);

  const matchedUser = (userSearchData?.items || []).find(
    (item) => String(item?.login || '').toLowerCase() === cleanUsername.toLowerCase(),
  );
  if (!matchedUser) {
    return null;
  }

  const repoList = Array.isArray(repoSearchData?.items) ? repoSearchData.items : [];
  const profile = {
    login: matchedUser.login,
    id: matchedUser.id,
    avatar_url: matchedUser.avatar_url,
    html_url: matchedUser.html_url || `https://github.com/${matchedUser.login}`,
    name: matchedUser.login,
    company: '',
    blog: '',
    location: '',
    bio: '',
    public_repos: Number(repoSearchData?.total_count ?? repoList.length),
    followers: 0,
    following: 0,
  };

  return {
    profile,
    repos: repoList,
    stats: computeDeveloperStats(profile, repoList),
    activity: buildActivitySummary([], repoList),
    eventsLoaded: false,
    isDemo: false,
  };
}

/**
 * Lazy-load recent public push/commit events for a candidate (cached 30 min)
 * so Recruiter Candidate Audit stays rich without wasting calls during Compare.
 */
export async function fetchCandidateActivity(username, signal, repos = [], options = {}) {
  const cleanUsername = String(username || '').trim().replace(/^@/, '');
  if (!cleanUsername) return buildActivitySummary([], repos);

  const cacheKey = cleanUsername.toLowerCase();
  const forceRefresh = Boolean(options?.forceRefresh);
  if (!forceRefresh) {
    const cachedEvents = readPersistentCache(ACTIVITY_CACHE_PREFIX, cacheKey);
    if (Array.isArray(cachedEvents)) {
      return buildActivitySummary(cachedEvents, repos);
    }
  }

  const encoded = encodeURIComponent(cleanUsername);
  const eventsRes = await githubFetch(`users/${encoded}/events/public?per_page=30`, { signal });
  const events = eventsRes.ok ? await eventsRes.json() : [];
  const safeEvents = Array.isArray(events) ? events : [];
  if (eventsRes.ok) {
    writePersistentCache(ACTIVITY_CACHE_PREFIX, cacheKey, safeEvents);
  }
  return buildActivitySummary(safeEvents, repos);
}

/**
 * Fetch a GitHub developer profile and up to 100 recently updated repositories,
 * caching results in RAM + localStorage (30-min TTL) and routing via /api/github on Vercel.
 */
export async function fetchDeveloperBundle(username, signal, options = {}) {
  const cleanUsername = String(username || '').trim().replace(/^@/, '');
  if (!cleanUsername) {
    throw new Error('Please enter a valid GitHub username.');
  }

  const forceRefresh = Boolean(options?.forceRefresh);
  const includeEvents = Boolean(options?.includeEvents);
  const cacheKey = cleanUsername.toLowerCase();

  if (!forceRefresh) {
    if (sessionBundleCache.has(cacheKey)) {
      return sessionBundleCache.get(cacheKey);
    }
    const persisted = readPersistentCache(BUNDLE_CACHE_PREFIX, cacheKey);
    if (persisted && persisted.profile) {
      sessionBundleCache.set(cacheKey, persisted);
      return persisted;
    }
  }

  const encoded = encodeURIComponent(cleanUsername);
  const eventsPromise = includeEvents
    ? githubFetch(`users/${encoded}/events/public?per_page=30`, { signal })
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => (Array.isArray(data) ? data : []))
        .catch((err) => {
          if (err?.name === 'AbortError') throw err;
          return [];
        })
    : Promise.resolve(null);

  const [profileRes, reposRes, events] = await Promise.all([
    githubFetch(`users/${encoded}`, { signal }),
    githubFetch(`users/${encoded}/repos?per_page=100&sort=updated`, { signal }),
    eventsPromise,
  ]);

  if (
    profileRes.status === 403 ||
    profileRes.status === 429 ||
    reposRes.status === 403 ||
    reposRes.status === 429
  ) {
    const searchBundle = await fetchViaLiveSearchApi(cleanUsername, signal);
    if (searchBundle) {
      sessionBundleCache.set(cacheKey, searchBundle);
      writePersistentCache(BUNDLE_CACHE_PREFIX, cacheKey, searchBundle);
      return searchBundle;
    }
    throw buildApiError(!profileRes.ok ? profileRes : reposRes, cleanUsername);
  }

  if (!profileRes.ok) {
    throw buildApiError(profileRes, cleanUsername);
  }

  if (!reposRes.ok) {
    throw buildApiError(reposRes, cleanUsername);
  }

  const [profile, repos] = await Promise.all([profileRes.json(), reposRes.json()]);
  const repoList = Array.isArray(repos) ? repos : [];

  if (Array.isArray(events)) {
    writePersistentCache(ACTIVITY_CACHE_PREFIX, cacheKey, events);
  }

  const cachedEvents = Array.isArray(events)
    ? events
    : readPersistentCache(ACTIVITY_CACHE_PREFIX, cacheKey);

  const bundle = {
    profile,
    repos: repoList,
    stats: computeDeveloperStats(profile, repoList),
    activity: buildActivitySummary(cachedEvents || [], repoList),
    eventsLoaded: Boolean(cachedEvents),
    isDemo: false,
  };
  sessionBundleCache.set(cacheKey, bundle);
  writePersistentCache(BUNDLE_CACHE_PREFIX, cacheKey, bundle);
  return bundle;
}

function stripMarkdownNoise(rawMarkdown) {
  if (!rawMarkdown) return '';
  let text = String(rawMarkdown);

  // Remove HTML comments and fenced code blocks for prose extraction
  text = text.replace(/<!--[\s\S]*?-->/g, ' ');
  // Remove linked badge images [![alt](img)](url) and reference badges [![alt][ref]][ref]
  text = text.replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, ' ');
  text = text.replace(/\[!\[[^\]]*\]\[[^\]]*\]\]\[[^\]]*\]/g, ' ');
  // Remove markdown images ![alt](url) and ![alt][ref]
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  text = text.replace(/!\[[^\]]*\]\[[^\]]*\]/g, ' ');
  // Remove raw HTML tags (img, picture, div, p, br, a, badges, etc.)
  text = text.replace(/<\/?[a-zA-Z][^>]*>/g, ' ');
  // Remove reference link definitions [id]: https://...
  text = text.replace(/^\[[^\]]+\]:\s*\S+.*$/gm, '');
  // Unwrap inline markdown links [label](url) -> label
  text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  // Remove leftover empty link brackets
  text = text.replace(/\[\s*\]/g, '');
  // Remove markdown table divider rows
  text = text.replace(/^\|?[\s:|-]+\|[\s:|-]*$/gm, '');
  // Clean emphasis markers while keeping readable text
  text = text.replace(/(\*\*|__)(.*?)\1/g, '$2');
  text = text.replace(/`([^`]+)`/g, '$1');
  // Normalize whitespace per line and collapse excessive blank lines
  text = text
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return text;
}

function stripCodeBlocks(text) {
  return String(text || '').replace(/```[\s\S]*?```/g, '\n');
}

function extractSections(cleanedMarkdown) {
  const withoutCode = stripCodeBlocks(cleanedMarkdown);
  const lines = withoutCode.split('\n');
  const sections = [];
  let current = { heading: '', level: 0, lines: [] };

  for (const line of lines) {
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      if (current.heading || current.lines.length > 0) {
        sections.push(current);
      }
      current = {
        heading: headingMatch[2].replace(/[#*_`]/g, '').trim(),
        level: headingMatch[1].length,
        lines: [],
      };
    } else {
      current.lines.push(line);
    }
  }
  if (current.heading || current.lines.length > 0) {
    sections.push(current);
  }
  return sections;
}

function extractIdea(sections, repoMeta) {
  const priorityHeadings = ['about', 'overview', 'motivation', 'problem', 'introduction', 'why', 'summary'];

  const findMeaningfulParagraph = (lines) => {
    const paragraphs = lines
      .join('\n')
      .split(/\n{2,}/)
      .map((p) => p.replace(/^[-*•>\d.]+\s+/gm, '').replace(/\s+/g, ' ').trim())
      .filter((p) => p.length >= 30 && !/^https?:\/\//i.test(p));
    return paragraphs[0] || '';
  };

  for (const section of sections) {
    const lower = section.heading.toLowerCase();
    if (priorityHeadings.some((h) => lower.includes(h))) {
      const candidate = findMeaningfulParagraph(section.lines);
      if (candidate) {
        return candidate.length > 320 ? `${candidate.slice(0, 317).trim()}...` : candidate;
      }
    }
  }

  for (const section of sections) {
    const candidate = findMeaningfulParagraph(section.lines);
    if (candidate) {
      return candidate.length > 320 ? `${candidate.slice(0, 317).trim()}...` : candidate;
    }
  }

  const desc = String(repoMeta?.description || '').trim();
  const lang = repoMeta?.language || 'multi-language';
  const topics = Array.isArray(repoMeta?.topics) && repoMeta.topics.length > 0
    ? ` across ${repoMeta.topics.slice(0, 4).join(', ')}`
    : '';
  if (desc) {
    return `${desc} Built primarily with ${lang}${topics}.`;
  }
  return `Open-source ${lang} repository${topics} focused on clean, modular engineering.`;
}

function extractHowItWorks(sections, repoMeta) {
  const workflowHeadings = [
    'how it works',
    'architecture',
    'workflow',
    'features',
    'pipeline',
    'usage',
    'getting started',
    'quick start',
    'design',
  ];

  const bullets = [];
  const collectBullets = (lines) => {
    for (const line of lines) {
      const match = line.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/);
      if (match) {
        const cleaned = match[1].replace(/\s+/g, ' ').trim();
        if (cleaned.length >= 12 && !bullets.includes(cleaned)) {
          bullets.push(cleaned.length > 180 ? `${cleaned.slice(0, 177).trim()}...` : cleaned);
        }
      }
      if (bullets.length >= 5) break;
    }
  };

  for (const section of sections) {
    const lower = section.heading.toLowerCase();
    if (workflowHeadings.some((h) => lower.includes(h))) {
      collectBullets(section.lines);
      if (bullets.length >= 5) break;
    }
  }

  if (bullets.length < 2) {
    for (const section of sections) {
      collectBullets(section.lines);
      if (bullets.length >= 5) break;
    }
  }

  if (bullets.length > 0) {
    return bullets.slice(0, 5);
  }

  const name = repoMeta?.name || 'This repository';
  const lang = repoMeta?.language || 'its primary stack';
  const topics = Array.isArray(repoMeta?.topics) && repoMeta.topics.length > 0
    ? repoMeta.topics.slice(0, 3).join(', ')
    : 'modular components';
  const stars = Number(repoMeta?.stargazers_count) || 0;

  return [
    `${name} structures core domain logic and entrypoints using ${lang}.`,
    `Organizes key capabilities around ${topics} for predictable reuse and maintenance.`,
    stars > 0
      ? `Validated by community adoption (${stars.toLocaleString()} stars) and tracked issue workflows.`
      : 'Maintained with versioned commits and clean repository documentation.',
  ];
}

function normalizeImplementationLanguages(languagesMap, repoMeta) {
  const entries =
    languagesMap && typeof languagesMap === 'object'
      ? Object.entries(languagesMap).filter(([, bytes]) => Number(bytes) > 0)
      : [];

  if (entries.length === 0) {
    if (!repoMeta?.language) return [];
    return [
      {
        name: repoMeta.language,
        bytes: 1,
        percent: 100,
        color: getLanguageColor(repoMeta.language),
      },
    ];
  }

  const totalBytes = entries.reduce((sum, [, bytes]) => sum + Number(bytes), 0);
  return entries
    .sort((a, b) => Number(b[1]) - Number(a[1]))
    .slice(0, 6)
    .map(([name, bytes]) => {
      const numericBytes = Number(bytes);
      const rawPct = totalBytes > 0 ? (numericBytes / totalBytes) * 100 : 0;
      const percent = rawPct >= 1 ? Math.round(rawPct) : Math.round(rawPct * 10) / 10;
      return {
        name,
        bytes: numericBytes,
        percent,
        color: getLanguageColor(name),
      };
    });
}

function normalizeCommits(commits) {
  if (!Array.isArray(commits)) return [];
  return commits.slice(0, 6).map((c) => {
    const rawMsg = c?.commit?.message || c?.message || 'Repository commit';
    return {
      sha: String(c?.sha || '').slice(0, 7) || 'HEAD',
      message: String(rawMsg).split('\n')[0].trim(),
      author: c?.commit?.author?.name || c?.author?.login || c?.author || 'Contributor',
      date: c?.commit?.author?.date || c?.date || null,
    };
  });
}

/**
 * Parse raw README markdown together with repository metadata, GitHub language
 * byte counts, and recent commits into a structured Deep-Dive brief.
 */
export function parseReadmeBrief(markdown, repoMeta = {}, languagesMap = {}, commits = []) {
  const cleanedReadme = stripMarkdownNoise(markdown);
  const sections = extractSections(cleanedReadme);
  const idea = extractIdea(sections, repoMeta);
  const howItWorks = extractHowItWorks(sections, repoMeta);

  const licenseObj = repoMeta?.license;
  const license =
    typeof licenseObj === 'string'
      ? licenseObj
      : licenseObj?.spdx_id && licenseObj.spdx_id !== 'NOASSERTION'
        ? licenseObj.spdx_id
        : licenseObj?.name || null;

  const excerptSource = stripCodeBlocks(cleanedReadme)
    .replace(/^#{1,4}\s+/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const readmeExcerpt = excerptSource
    ? excerptSource.length > 1000
      ? `${excerptSource.slice(0, 997).trim()}...`
      : excerptSource
    : repoMeta?.description
      ? `${repoMeta.description} (No standalone README.md excerpt was returned for this repository.)`
      : 'No README.md content was published for this repository.';

  return {
    idea,
    howItWorks,
    implementation: {
      languages: normalizeImplementationLanguages(languagesMap, repoMeta),
      topics: Array.isArray(repoMeta?.topics) ? repoMeta.topics : [],
      isFork: Boolean(repoMeta?.fork),
      license,
      homepage: repoMeta?.homepage ? String(repoMeta.homepage).trim() : '',
      openIssues: Number(repoMeta?.open_issues_count) || 0,
    },
    recentCommits: normalizeCommits(commits),
    readmeExcerpt,
    source: 'live',
  };
}

/**
 * Fetch README, recent commits, and language byte distribution for a repository
 * in parallel. Ignores 404/409 responses on readme/commits gracefully.
 */
export async function fetchRepoDeepDive(
  owner,
  repoName,
  repoMeta = {},
  signal,
  isDemo = false,
  demoFallbackFn = null,
) {
  if (isDemo) {
    return typeof demoFallbackFn === 'function'
      ? demoFallbackFn(owner, repoName, repoMeta)
      : null;
  }

  const cleanOwner = String(owner || '').trim();
  const cleanRepo = String(repoName || '').trim();
  if (!cleanOwner || !cleanRepo) {
    throw new Error('Repository owner and name are required.');
  }

  const repoCacheKey = `${cleanOwner.toLowerCase()}/${cleanRepo.toLowerCase()}`;
  const cachedRepo = readPersistentCache(REPO_CACHE_PREFIX, repoCacheKey);
  if (cachedRepo) {
    return cachedRepo;
  }

  const encOwner = encodeURIComponent(cleanOwner);
  const encRepo = encodeURIComponent(cleanRepo);

  const [readmeRes, commitsRes, languagesRes] = await Promise.all([
    githubFetch(`repos/${encOwner}/${encRepo}/readme`, { signal, raw: true }),
    githubFetch(`repos/${encOwner}/${encRepo}/commits?per_page=6`, { signal }),
    githubFetch(`repos/${encOwner}/${encRepo}/languages`, { signal }),
  ]);

  const checkRateLimit = (res) => {
    const remaining = res.headers?.get?.('x-ratelimit-remaining');
    return res.status === 403 || res.status === 429 || remaining === '0';
  };

  if (checkRateLimit(readmeRes) || checkRateLimit(commitsRes) || checkRateLimit(languagesRes)) {
    throw buildApiError(
      checkRateLimit(readmeRes) ? readmeRes : checkRateLimit(commitsRes) ? commitsRes : languagesRes,
      `${cleanOwner}/${cleanRepo}`,
    );
  }

  const markdown =
    readmeRes.ok
      ? await readmeRes.text()
      : readmeRes.status === 404 || readmeRes.status === 409
        ? ''
        : '';

  const commits =
    commitsRes.ok
      ? await commitsRes.json()
      : commitsRes.status === 404 || commitsRes.status === 409
        ? []
        : [];

  const languagesMap =
    languagesRes.ok
      ? await languagesRes.json()
      : languagesRes.status === 404 || languagesRes.status === 409
        ? {}
        : {};

  const brief = parseReadmeBrief(markdown, repoMeta, languagesMap, commits);
  writePersistentCache(REPO_CACHE_PREFIX, repoCacheKey, brief);
  return brief;
}
