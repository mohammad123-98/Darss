'use strict';

const { getDb, findUserById, save, isUserActive } = require('./store');

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(res, status, data) {
  if (res.writableEnded) return;
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(payload);
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (!key) continue;
    out[key] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function sessionCookie(token, maxAgeSeconds) {
  return `dk_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}`;
}

function clearSessionCookie() {
  return 'dk_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0';
}

function readJson(req, limit = 1_000_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let done = false;
    const chunks = [];
    req.on('data', (chunk) => {
      if (done) return;
      size += chunk.length;
      if (size > limit) {
        done = true;
        reject(new ApiError(413, 'حجم داده‌های ارسالی بیش از حد مجاز است.'));
        req.resume();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (done) return;
      done = true;
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new ApiError(400, 'داده‌های ارسالی معتبر نیست.'));
      }
    });
    req.on('error', (err) => {
      if (done) return;
      done = true;
      reject(err);
    });
  });
}

function getAuth(req) {
  const db = getDb();
  const token = parseCookies(req).dk_session;
  if (!token) return null;
  const session = db.sessions.find((s) => s.token === token);
  if (!session) return null;
  if (session.expiresAt <= Date.now()) {
    db.sessions = db.sessions.filter((s) => s.token !== token);
    save();
    return null;
  }
  const user = findUserById(session.userId);
  if (!user) {
    db.sessions = db.sessions.filter((s) => s.token !== token);
    save();
    return null;
  }
  return { user, session };
}

function requireUser(req) {
  const auth = getAuth(req);
  if (!auth) throw new ApiError(401, 'برای ادامه ابتدا وارد حساب کاربری خود شوید.');
  if (auth.user.banned) {
    const db = getDb();
    db.sessions = db.sessions.filter((s) => s.userId !== auth.user.id);
    save();
    throw new ApiError(403, 'حساب شما توسط مدیر مسدود شده است.');
  }
  if (!isUserActive(auth.user)) {
    const db = getDb();
    db.sessions = db.sessions.filter((s) => s.userId !== auth.user.id);
    save();
    throw new ApiError(403, 'مدت اشتراک حساب شما به پایان رسیده است. برای تمدید با مدیر سایت تماس بگیرید.');
  }
  return auth.user;
}

function requireAdmin(req) {
  const user = requireUser(req);
  if (user.role !== 'admin') throw new ApiError(403, 'دسترسی فقط برای مدیر سایت مجاز است.');
  return user;
}

function publicUser(user) {
  if (!user) return null;
  const now = Date.now();
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
    banned: Boolean(user.banned),
    active: isUserActive(user, now),
    expired: user.role !== 'admin' && !user.banned && !(Number(user.expiresAt) > now),
    expiresAt: user.role === 'admin' ? null : user.expiresAt || null,
    createdAt: user.createdAt,
    lastLoginAt: user.lastLoginAt || null,
  };
}

/** Persian-friendly normalisation used for search. */
function norm(value) {
  return String(value || '')
    .toLocaleLowerCase('fa')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ًٌٍَُِّْـ]/g, '')
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isValidColor(value) {
  return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
}

function str(value, { min = 0, max = 500, label = 'مقدار', trim = true } = {}) {
  if (typeof value !== 'string' && typeof value !== 'number') {
    throw new ApiError(400, `${label} را وارد کنید.`);
  }
  let out = String(value);
  if (trim) out = out.trim();
  if (out.length < min) throw new ApiError(400, `${label} باید حداقل ${min} نویسه باشد.`);
  if (out.length > max) throw new ApiError(400, `${label} نباید بیشتر از ${max} نویسه باشد.`);
  return out;
}

function int(value, { min = 0, max = 1000000, label = 'مقدار', fallback = null } = {}) {
  if (value === undefined || value === null || value === '') {
    if (fallback !== null) return fallback;
    throw new ApiError(400, `${label} را وارد کنید.`);
  }
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) {
    throw new ApiError(400, `${label} معتبر نیست.`);
  }
  return Math.floor(n);
}

module.exports = {
  ApiError,
  sendJson,
  parseCookies,
  sessionCookie,
  clearSessionCookie,
  readJson,
  getAuth,
  requireUser,
  requireAdmin,
  publicUser,
  norm,
  isValidColor,
  str,
  int,
};
