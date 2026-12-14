// ============================================================================
// VERCEL SERVERLESS GITHUB PROXY (/api/github)
// Injects process.env.GITHUB_TOKEN server-side (5,000 req/hr) + Edge CDN Cache
// Never exposes GITHUB_TOKEN to the browser bundle.
// ============================================================================

const GITHUB_API_BASE = 'https://api.github.com';

const ALLOWED_PATH_PATTERNS = [
  /^users\/[a-zA-Z0-9-]{1,39}$/,
  /^users\/[a-zA-Z0-9-]{1,39}\/repos(?:\?.*)?$/,
  /^users\/[a-zA-Z0-9-]{1,39}\/events\/public(?:\?.*)?$/,
  /^repos\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+\/readme$/,
  /^repos\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+\/commits(?:\?.*)?$/,
  /^repos\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+\/languages$/,
  /^search\/users\?.*$/,
  /^search\/repositories\?.*$/,
];

function isAllowedGitHubPath(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return false;
  const trimmed = rawPath.replace(/^\/+/, '').trim();
  if (!trimmed || trimmed.includes('..') || /^https?:/i.test(trimmed)) {
    return false;
  }
  return ALLOWED_PATH_PATTERNS.some((pattern) => pattern.test(trimmed));
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed. Only GET is supported.' });
  }

  const rawPath = Array.isArray(req.query?.path) ? req.query.path[0] : req.query?.path;
  const cleanPath = String(rawPath || '').replace(/^\/+/, '').trim();

  if (!isAllowedGitHubPath(cleanPath)) {
    return res.status(400).json({
      error: 'Invalid or disallowed GitHub API path.',
    });
  }

  const wantRaw = req.query?.raw === '1';
  const token = process.env.GITHUB_TOKEN ? String(process.env.GITHUB_TOKEN).trim() : '';

  const headers = {
    Accept: wantRaw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
    'User-Agent': 'GitPulse-API-Comparator-Vercel-Proxy',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const upstream = await fetch(`${GITHUB_API_BASE}/${cleanPath}`, { headers });
    const bodyText = await upstream.text();

    const rateRemaining = upstream.headers.get('x-ratelimit-remaining');
    const rateReset = upstream.headers.get('x-ratelimit-reset');
    if (rateRemaining !== null) res.setHeader('x-ratelimit-remaining', rateRemaining);
    if (rateReset !== null) res.setHeader('x-ratelimit-reset', rateReset);
    res.setHeader('x-gitpulse-proxy', 'vercel');
    res.setHeader('x-gitpulse-authenticated', token ? 'true' : 'false');

    if (upstream.ok) {
      // Cache successful responses at Vercel Edge CDN for 10 min (5 min stale-while-revalidate)
      res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=300');
    } else {
      res.setHeader('Cache-Control', 'no-store');
    }

    const contentType = upstream.headers.get('content-type') || (wantRaw ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8');
    res.setHeader('Content-Type', contentType);
    return res.status(upstream.status).send(bodyText);
  } catch (err) {
    return res.status(502).json({
      error: err?.message || 'Upstream GitHub API request failed.',
    });
  }
}
