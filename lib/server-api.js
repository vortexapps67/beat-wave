const crypto = require('crypto');
const { loadEnv } = require('./env');

function sitePaths(env) {
  const collection = String(env.FIRESTORE_CONFIG_COLLECTION || 'beatwave').trim() || 'beatwave';
  const doc = String(env.FIRESTORE_CONFIG_DOC || 'site_config').trim() || 'site_config';
  return { collection, doc };
}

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

async function readBodyText(req, limit) {
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body)) return req.body.toString('utf8');
    if (typeof req.body === 'object') return JSON.stringify(req.body);
    return String(req.body);
  }
  return readRawBody(req, limit);
}

function youtubeKeys(env) {
  const raw = env.YOUTUBE_API_KEYS || env.YOUTUBE_API_KEY || '';
  return String(raw).split(',').map((key) => key.trim()).filter(Boolean);
}

function firebaseApiKey(env) {
  return String(env.FIREBASE_API_KEY || '').trim();
}

function firestoreDocumentsBase(env) {
  const projectId = String(env.FIREBASE_PROJECT_ID || '').trim();
  if (!projectId) return null;
  return 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(projectId) + '/databases/(default)/documents';
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJsonWithTimeout(url, options, timeoutMs) {
  const response = await fetchWithTimeout(url, options, timeoutMs);
  let data = null;
  try { data = await response.json(); } catch {}
  return { response, data };
}

function decodeValue(value) {
  if (!value || typeof value !== 'object') return null;
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return Number(value.doubleValue);
  if ('timestampValue' in value) return value.timestampValue;
  if ('nullValue' in value) return null;
  if ('arrayValue' in value) return (value.arrayValue && value.arrayValue.values || []).map(decodeValue);
  if ('mapValue' in value) {
    const out = {};
    const fields = value.mapValue && value.mapValue.fields || {};
    Object.keys(fields).forEach((key) => { out[key] = decodeValue(fields[key]); });
    return out;
  }
  return null;
}

function decodeFields(fields) {
  const out = {};
  Object.keys(fields || {}).forEach((key) => { out[key] = decodeValue(fields[key]); });
  return out;
}

async function handleSite(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendJson(res, 405, { error: { message: 'Method not allowed.' } }, { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' });
  }
  const env = loadEnv();
  const base = firestoreDocumentsBase(env);
  if (!base) {
    return sendJson(res, 503, { error: { message: 'Firebase is not configured on the server.' } }, { 'Cache-Control': 'no-store' });
  }
  const { collection, doc } = sitePaths(env);
  const siteUrl = base + '/' + encodeURIComponent(collection) + '/' + encodeURIComponent(doc);
  const teamUrl = base + '/team?pageSize=100';
  let okCount = 0;
  const [configResult, teamResult] = await Promise.all([
    fetchJsonWithTimeout(siteUrl, { headers: { Accept: 'application/json' } }, 10000)
      .then(({ response, data }) => {
        if (response.ok && data && typeof data === 'object') {
          okCount++;
          return decodeFields(data.fields);
        }
        return null;
      })
      .catch(() => null),
    fetchJsonWithTimeout(teamUrl, { headers: { Accept: 'application/json' } }, 10000)
      .then(({ response, data }) => {
        if (response.ok && data && typeof data === 'object') {
          okCount++;
          return Array.isArray(data.documents) ? data.documents.map((doc) => decodeFields(doc && doc.fields)) : [];
        }
        return null;
      })
      .catch(() => null)
  ]);
  if (!okCount) {
    return sendJson(res, 502, { error: { message: 'Unable to load site data.' } }, { 'Cache-Control': 'no-store' });
  }
  const config = configResult || {};
  let team = Array.isArray(teamResult) ? teamResult.filter((member) => member && typeof member === 'object') : [];
  team.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  if (!team.length && Array.isArray(config.team)) team = config.team;
  return sendJson(res, 200, { config, team }, { 'Cache-Control': 'no-store' });
}

function scrubProjectId(text, env) {
  const projectId = String(env.FIREBASE_PROJECT_ID || '').trim();
  if (!projectId) return text;
  return text.split(projectId).join('[project]');
}

async function handleFirestoreProxy(req, res, url) {
  const allowed = ['GET', 'POST', 'PATCH', 'DELETE'];
  if (!allowed.includes(req.method)) {
    return sendJson(res, 405, { error: { message: 'Method not allowed.' } }, { Allow: allowed.join(', '), 'Cache-Control': 'no-store' });
  }
  const authHeader = String(req.headers && (req.headers.authorization || req.headers.Authorization) || '').trim();
  if (!/^Bearer\s+\S+$/i.test(authHeader)) {
    return sendJson(res, 401, { error: { message: 'Authentication required.' } }, { 'Cache-Control': 'no-store' });
  }
  const env = loadEnv();
  const base = firestoreDocumentsBase(env);
  if (!base) {
    return sendJson(res, 503, { error: { message: 'Firebase is not configured on the server.' } }, { 'Cache-Control': 'no-store' });
  }
  const pathParam = String(url.searchParams.get('path') || '').trim();
  if (!pathParam || !pathParam.startsWith('/')) {
    return sendJson(res, 400, { error: { message: 'Missing document path.' } }, { 'Cache-Control': 'no-store' });
  }
  let inner;
  try {
    inner = new URL(pathParam, 'http://localhost');
  } catch {
    return sendJson(res, 400, { error: { message: 'Invalid document path.' } }, { 'Cache-Control': 'no-store' });
  }
  const rawSegments = inner.pathname.split('/').filter(Boolean);
  if (!rawSegments.length || rawSegments.length > 2) {
    return sendJson(res, 400, { error: { message: 'Invalid document path.' } }, { 'Cache-Control': 'no-store' });
  }
  const decoded = [];
  for (const rawSegment of rawSegments) {
    let segment;
    try { segment = decodeURIComponent(rawSegment); } catch {
      return sendJson(res, 400, { error: { message: 'Invalid document path.' } }, { 'Cache-Control': 'no-store' });
    }
    if (!segment || segment === '.' || segment === '..' || segment.length > 200 || !/^[A-Za-z0-9._~-]+$/.test(segment)) {
      return sendJson(res, 400, { error: { message: 'Invalid document path.' } }, { 'Cache-Control': 'no-store' });
    }
    decoded.push(segment);
  }
  let isSite = false;
  let segments;
  if (decoded.length === 1 && decoded[0] === 'site') {
    const { collection, doc } = sitePaths(env);
    segments = [collection, doc];
    isSite = true;
  } else if (decoded[0] === 'team' && decoded.length <= 2) {
    segments = decoded;
  } else {
    return sendJson(res, 403, { error: { message: 'Document path is not allowed.' } }, { 'Cache-Control': 'no-store' });
  }
  if (isSite ? !['GET', 'PATCH'].includes(req.method) : !['GET', 'POST', 'PATCH', 'DELETE'].includes(req.method)) {
    return sendJson(res, 405, { error: { message: 'Method not allowed for this document.' } }, { 'Cache-Control': 'no-store' });
  }
  const query = new URLSearchParams();
  if (!isSite) {
    const pageSize = inner.searchParams.get('pageSize');
    if (pageSize && /^\d{1,3}$/.test(pageSize) && Number(pageSize) >= 1 && Number(pageSize) <= 300) query.set('pageSize', pageSize);
    const pageToken = inner.searchParams.get('pageToken');
    if (pageToken && pageToken.length <= 2048 && /^[A-Za-z0-9._~-]+$/.test(pageToken)) query.set('pageToken', pageToken);
  }
  const upstreamUrl = base + '/' + segments.map(encodeURIComponent).join('/') + (query.toString() ? '?' + query.toString() : '');
  const headers = { Accept: 'application/json', Authorization: authHeader };
  let body;
  if (!['GET', 'DELETE'].includes(req.method)) {
    let raw;
    try { raw = await readBodyText(req, 65536); } catch (err) {
      return sendJson(res, err.status || 400, { error: { message: err.message || 'Invalid request body.' } }, { 'Cache-Control': 'no-store' });
    }
    if (raw) {
      const looksJson = String(req.headers && req.headers['content-type'] || '').includes('application/json') || /^\s*[{[]/.test(raw);
      if (looksJson) {
        try { JSON.parse(raw); } catch {
          return sendJson(res, 400, { error: { message: 'Invalid JSON body.' } }, { 'Cache-Control': 'no-store' });
        }
        headers['Content-Type'] = 'application/json';
      }
      body = raw;
    }
  }
  let upstream;
  try {
    upstream = await fetchWithTimeout(upstreamUrl, { method: req.method, headers, body }, 15000);
  } catch {
    return sendJson(res, 502, { error: { message: 'Firestore request failed.' } }, { 'Cache-Control': 'no-store' });
  }
  let text = '';
  try { text = await upstream.text(); } catch {}
  try {
    const data = JSON.parse(text);
    const scrub = (value) => {
      if (Array.isArray(value)) return value.map(scrub);
      if (value && typeof value === 'object') {
        if (typeof value.name === 'string') {
          const marker = value.name.indexOf('/documents/');
          if (marker !== -1) value.name = value.name.slice(marker);
        }
        Object.keys(value).forEach((key) => { value[key] = scrub(value[key]); });
      }
      return value;
    };
    scrub(data);
    text = JSON.stringify(data);
  } catch {}
  text = scrubProjectId(text, env);
  res.writeHead(upstream.status || 502, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(text),
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store'
  });
  res.end(text);
}

async function handleAudius(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendJson(res, 405, { error: { message: 'Method not allowed.' } }, { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' });
  }
  const q = String(url.searchParams.get('q') || '').trim().slice(0, 200);
  const trending = url.searchParams.get('trending') === '1';
  const requestedLimit = parseInt(url.searchParams.get('limit') || '18', 10);
  const limit = Math.min(25, Math.max(1, Number.isFinite(requestedLimit) ? requestedLimit : 18));
  if (!q && !trending) {
    return sendJson(res, 400, { error: { message: 'Missing search query.' } }, { 'Cache-Control': 'no-store' });
  }
  const hosts = [
    'https://discoveryprovider.audius.co',
    'https://discoveryprovider2.audius.co',
    'https://audius-discovery-1.cultur3stake.com'
  ];
  const path = trending
    ? '/v1/tracks/trending?app_name=BeatWave&limit=' + limit
    : '/v1/tracks/search?app_name=BeatWave&query=' + encodeURIComponent(q) + '&limit=' + limit;
  for (const host of hosts) {
    try {
      const { response, data } = await fetchJsonWithTimeout(host + path, { headers: { Accept: 'application/json' } }, 9000);
      if (!response.ok || !data || !Array.isArray(data.data)) continue;
      const items = data.data
        .filter((track) => track && track.id && track.title && track.is_streamable !== false)
        .map((track) => {
          const art = track.artwork && (track.artwork['480x480'] || track.artwork['1000x1000'] || track.artwork['150x150']) || '';
          return {
            id: String(track.id),
            source: 'audius',
            title: String(track.title),
            artist: track.user && track.user.name ? String(track.user.name) : 'Independent Artist',
            artwork: art,
            duration: Number(track.duration) || 0,
            streamUrl: host + '/v1/tracks/' + encodeURIComponent(track.id) + '/stream?app_name=BeatWave'
          };
        });
      return sendJson(res, 200, { source: 'audius', items }, { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' });
    } catch {}
  }
  return sendJson(res, 502, { error: { message: 'Audius catalog is temporarily unavailable.' } }, { 'Cache-Control': 'no-store' });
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

async function handleAdminPasscode(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: { message: 'Method not allowed.' } }, { Allow: 'POST', 'Cache-Control': 'no-store' });
  }
  let body;
  try { body = await readJsonBody(req); }
  catch (err) {
    return sendJson(res, err.status || 400, { error: { message: err.message || 'Invalid request body.' } }, { 'Cache-Control': 'no-store' });
  }
  const passcode = typeof body.passcode === 'string' ? body.passcode : '';
  if (!passcode) {
    return sendJson(res, 400, { error: { message: 'Enter the admin passcode.' } }, { 'Cache-Control': 'no-store' });
  }
  const env = loadEnv();
  const expected = String(env.ADMIN_PASSWORD || '');
  if (!expected) {
    return sendJson(res, 503, { error: { message: 'Admin unlock is not configured on the server.' } }, { 'Cache-Control': 'no-store' });
  }
  const actualDigest = crypto.createHash('sha256').update(passcode).digest();
  const expectedDigest = crypto.createHash('sha256').update(expected).digest();
  if (!crypto.timingSafeEqual(actualDigest, expectedDigest)) {
    return sendJson(res, 401, { error: { message: 'Incorrect passcode.' } }, { 'Cache-Control': 'no-store' });
  }
  return sendJson(res, 200, { ok: true }, { 'Cache-Control': 'no-store' });
}

async function handleApiRequest(req, res, pathname) {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    const route = pathname || url.pathname;
    if (route === '/api/youtube' || route === '/api/youtube/search') return await handleYoutube(req, res, url);
    if (route === '/api/audius' || route === '/api/audius/search') return await handleAudius(req, res, url);
    if (route === '/api/admin-auth') return await handleAdminAuth(req, res);
    if (route === '/api/admin-passcode') return await handleAdminPasscode(req, res);
    if (route === '/api/site') return await handleSite(req, res);
    if (route === '/api/firestore') return await handleFirestoreProxy(req, res, url);
    return sendJson(res, 404, { error: { message: 'Not found.' } }, { 'Cache-Control': 'no-store' });
  } catch {
    return sendJson(res, 500, { error: { message: 'Internal server error.' } }, { 'Cache-Control': 'no-store' });
  }
}

module.exports = { handleApiRequest };
