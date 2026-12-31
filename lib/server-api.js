const { loadEnv } = require('./env');

function sendJson(res, status, payload, headers) {
  if (res.headersSent) return;
  const body = JSON.stringify(payload);
  res.writeHead(status, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff'
  }, headers || {}));
  res.end(body);
}

function readRawBody(req, limit) {
  return new Promise((resolve, reject) => {
    let data = '';
    let size = 0;
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      size += Buffer.byteLength(chunk);
      if (size > limit) {
        reject(Object.assign(new Error('Payload too large'), { status: 413 }));
        req.destroy();
        return;
      }
      data += chunk;
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
    const raw = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : String(req.body);
    if (!raw.trim()) return {};
    try { return JSON.parse(raw); } catch { throw Object.assign(new Error('Invalid JSON body'), { status: 400 }); }
  }
  const raw = await readRawBody(req, 8192);
  if (!raw.trim()) return {};
  try { return JSON.parse(raw); } catch { throw Object.assign(new Error('Invalid JSON body'), { status: 400 }); }
}

function parseJsonEnv(value) {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function youtubeKeys(env) {
  const raw = env.YOUTUBE_API_KEYS || env.YOUTUBE_API_KEY || '';
  return String(raw).split(',').map((key) => key.trim()).filter(Boolean);
}

function firebaseApiKey(env) {
  const direct = String(env.FIREBASE_API_KEY || env.FIREBASE_ADMIN_API_KEY || '').trim();
  if (direct) return direct;
  for (const name of ['FIREBASE_CONFIGS', 'FIREBASE_ADMIN_CONFIG']) {
    const parsed = parseJsonEnv(env[name]);
    if (!parsed) continue;
    const config = parsed.firebaseConfig || parsed.adminConfig || parsed;
    const key = config && (config.apiKey || config.api_key);
    if (key && String(key).trim()) return String(key).trim();
  }
  return '';
}

async function fetchJsonWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, Object.assign({}, options, { signal: controller.signal }));
    let data = null;
    try { data = await response.json(); } catch {}
    return { response, data };
  } finally {
    clearTimeout(timer);
  }
}

async function handleYoutube(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendJson(res, 405, { error: { message: 'Method not allowed.' } }, { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' });
  }
  const q = String(url.searchParams.get('q') || '').trim().slice(0, 200);
  if (!q) return sendJson(res, 400, { error: { message: 'Missing search query.' } }, { 'Cache-Control': 'no-store' });
  const requestedMax = parseInt(url.searchParams.get('maxResults') || '12', 10);
  const maxResults = Math.min(25, Math.max(1, Number.isFinite(requestedMax) ? requestedMax : 12));
  const env = loadEnv();
  const keys = youtubeKeys(env);
  if (!keys.length) {
    return sendJson(res, 503, { error: { message: 'YouTube search is not configured on the server.' } }, { 'Cache-Control': 'no-store' });
  }
  let lastStatus = 502;
  for (const key of keys) {
    const upstream = 'https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=' +
      maxResults + '&q=' + encodeURIComponent(q) + '&key=' + encodeURIComponent(key);
    try {
      const { response, data } = await fetchJsonWithTimeout(upstream, { headers: { Accept: 'application/json' } }, 10000);
      if (response.ok && data && !data.error) {
        return sendJson(res, 200, data, { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' });
      }
      lastStatus = response.status || 502;
      if (response.status >= 500 || response.status === 429 || response.status === 403 || response.status === 400) continue;
      break;
    } catch {
      lastStatus = 502;
    }
  }
  return sendJson(res, lastStatus === 400 || lastStatus === 403 || lastStatus === 429 ? 503 : 502, {
    error: { message: 'YouTube search is temporarily unavailable.' }
  }, { 'Cache-Control': 'no-store' });
}

async function handleAdminAuth(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: { message: 'Method not allowed.' } }, { Allow: 'POST', 'Cache-Control': 'no-store' });
  }
  let body;
  try { body = await readJsonBody(req); }
  catch (err) {
    return sendJson(res, err.status || 400, { error: { message: err.message || 'Invalid request body.' } }, { 'Cache-Control': 'no-store' });
  }
  const action = typeof body.action === 'string' ? body.action : '';
  const env = loadEnv();
  const apiKey = firebaseApiKey(env);
  if (!apiKey) {
    return sendJson(res, 503, { error: { message: 'Admin authentication is not configured on the server.' } }, { 'Cache-Control': 'no-store' });
  }
  if (action === 'login') {
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!email || !password) {
      return sendJson(res, 400, { error: { message: 'EMAIL_AND_PASSWORD_REQUIRED' } }, { 'Cache-Control': 'no-store' });
    }
    const upstream = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + encodeURIComponent(apiKey);
    try {
      const { response, data } = await fetchJsonWithTimeout(upstream, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, returnSecureToken: true })
      }, 10000);
      if (!response.ok) {
        const code = data && data.error && data.error.message ? data.error.message : 'AUTH_FAILED';
        return sendJson(res, response.status || 401, { error: { message: code } }, { 'Cache-Control': 'no-store' });
      }
      return sendJson(res, 200, {
        idToken: data.idToken,
        refreshToken: data.refreshToken,
        expiresIn: data.expiresIn,
        email: data.email,
        localId: data.localId
      }, { 'Cache-Control': 'no-store' });
    } catch {
      return sendJson(res, 502, { error: { message: 'AUTH_SERVICE_UNAVAILABLE' } }, { 'Cache-Control': 'no-store' });
    }
  }
  if (action === 'refresh') {
    const refreshToken = typeof body.refreshToken === 'string' ? body.refreshToken : '';
    if (!refreshToken) {
      return sendJson(res, 400, { error: { message: 'REFRESH_TOKEN_REQUIRED' } }, { 'Cache-Control': 'no-store' });
    }
    const upstream = 'https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(apiKey);
    try {
      const { response, data } = await fetchJsonWithTimeout(upstream, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(refreshToken)
      }, 10000);
      if (!response.ok) {
        return sendJson(res, response.status || 401, { error: { message: 'TOKEN_REFRESH_FAILED' } }, { 'Cache-Control': 'no-store' });
      }
      return sendJson(res, 200, {
        idToken: data.id_token,
        refreshToken: data.refresh_token || refreshToken,
        expiresIn: data.expires_in,
        userId: data.user_id
      }, { 'Cache-Control': 'no-store' });
    } catch {
      return sendJson(res, 502, { error: { message: 'AUTH_SERVICE_UNAVAILABLE' } }, { 'Cache-Control': 'no-store' });
    }
  }
  return sendJson(res, 400, { error: { message: 'Unsupported action.' } }, { 'Cache-Control': 'no-store' });
}

async function handleApiRequest(req, res, pathname) {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    const route = pathname || url.pathname;
    if (route === '/api/youtube' || route === '/api/youtube/search') return await handleYoutube(req, res, url);
    if (route === '/api/admin-auth') return await handleAdminAuth(req, res);
    return sendJson(res, 404, { error: { message: 'Not found.' } }, { 'Cache-Control': 'no-store' });
  } catch {
    return sendJson(res, 500, { error: { message: 'Internal server error.' } }, { 'Cache-Control': 'no-store' });
  }
}

module.exports = { handleApiRequest };
