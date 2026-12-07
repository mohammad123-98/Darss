'use strict';

const fs = require('fs');
const path = require('path');
const {
  ApiError,
  sendJson,
  readJson,
  getAuth,
  requireUser,
  requireAdmin,
  publicUser,
  sessionCookie,
  clearSessionCookie,
  parseCookies,
  str,
} = require('./http');
const {
  getDb,
  save,
  findUserByUsername,
  removeSessionsForUser,
  cleanSessions,
  isUserActive,
  UPLOAD_DIR,
} = require('./store');
const { verifyPassword, randomToken, newId } = require('./security');
const { itemView, queryItems, buildCounts, totals } = require('./items');
const adminApi = require('./admin-api');

const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
const BODY_LIMIT = 30 * 1024 * 1024;

const rateBuckets = new Map();
const recentDownloads = new Map();

function rateLimit(key, max, windowMs, message) {
  const now = Date.now();
  if (rateBuckets.size > 2000) {
    for (const [k, bucket] of rateBuckets) {
      if (bucket.reset <= now) rateBuckets.delete(k);
    }
  }
  let bucket = rateBuckets.get(key);
  if (!bucket || bucket.reset <= now) {
    bucket = { count: 0, reset: now + windowMs };
    rateBuckets.set(key, bucket);
  }
  bucket.count += 1;
  if (bucket.count > max) throw new ApiError(429, message);
}

function clientIp(req) {
  return req.socket.remoteAddress || 'unknown';
}

/** Any signed-in, active account can read the catalog; only admins get edit flags. */
function viewerFor(req) {
  const auth = getAuth(req);
  if (!auth || !isUserActive(auth.user)) return null;
  return auth.user;
}

function createSession(user) {
  const db = getDb();
  const now = Date.now();
  const token = randomToken(32);
  // A normal user's session can never outlive their subscription.
  let expiresAt = now + SESSION_TTL_MS;
  if (user.role !== 'admin' && Number(user.expiresAt) > now) {
    expiresAt = Math.min(expiresAt, Number(user.expiresAt));
  }
  db.sessions.push({ token, userId: user.id, createdAt: now, expiresAt });

  const mine = db.sessions
    .filter((s) => s.userId === user.id)
    .sort((a, b) => b.createdAt - a.createdAt);
  if (mine.length > 8) {
    const keep = new Set(mine.slice(0, 8).map((s) => s.token));
    db.sessions = db.sessions.filter((s) => s.userId !== user.id || keep.has(s.token));
  }
  save();
  return token;
}

function catalogFor(user) {
  const db = getDb();
  const counts = buildCounts(db.items);
  const subjects = [...db.subjects].sort((a, b) => (a.order || 0) - (b.order || 0));
  const grades = [...db.grades]
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map((g) => ({
      ...g,
      subjectCount: subjects.filter((s) => Array.isArray(s.gradeIds) && s.gradeIds.includes(g.id)).length,
      itemCount: counts.byGrade[g.id] || 0,
    }));
  const subjectList = subjects.map((s) => ({ ...s, itemCount: counts.bySubject[s.id] || 0 }));
  const types = [...db.types]
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map((t) => ({ ...t, itemCount: counts.byType[t.id] || 0 }));
  const recent = [...db.items]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 8)
    .map((item) => itemView(item, user));

  return {
    grades,
    subjects: subjectList,
    types,
    counts,
    stats: totals(db),
    recent,
  };
}

function publicStats() {
  const db = getDb();
  const counts = buildCounts(db.items);
  return {
    grades: [...db.grades]
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((g) => ({
        id: g.id,
        title: g.title,
        short: g.short,
        numeral: g.numeral,
        color1: g.color1,
        color2: g.color2,
        itemCount: counts.byGrade[g.id] || 0,
      })),
    stats: {
      items: db.items.length,
      downloads: db.items.reduce((sum, item) => sum + (item.downloads || 0), 0),
      users: db.users.length,
      subjects: db.subjects.length,
    },
  };
}

function sanitizeFileName(name) {
  const base = path.basename(String(name || 'file.pdf')).replace(/[\u0000-\u001f<>:"/\\|?*]/g, '-');
  const cleaned = base.trim().slice(0, 140) || 'file.pdf';
  return /\.pdf$/i.test(cleaned) ? cleaned : `${cleaned}.pdf`;
}

/**
 * Count one download per account+file, not one per HTTP request. PDF viewers
 * and download managers split files into several ranged requests; counting
 * every request used to inflate the download counter.
 */
function isNewDownload(req, item) {
  const range = String(req.headers.range || '');
  if (range && !/^bytes=0-/i.test(range)) return false;
  const token = parseCookies(req).dk_session || clientIp(req);
  const key = `${token}:${item.id}`;
  const now = Date.now();
  const last = recentDownloads.get(key);
  if (last && now - last < 15000) return false;
  if (recentDownloads.size > 5000) {
    for (const [k, ts] of recentDownloads) {
      if (now - ts > 60000) recentDownloads.delete(k);
    }
  }
  recentDownloads.set(key, now);
  return true;
}

function streamItemFile(req, res, item, asDownload) {
  const filePath = path.join(UPLOAD_DIR, item.storedName);
  if (!filePath.startsWith(UPLOAD_DIR) || !fs.existsSync(filePath)) {
    throw new ApiError(404, 'فایل روی سرور پیدا نشد.');
  }
  const stat = fs.statSync(filePath);
  const fileName = sanitizeFileName(item.fileName);
  const encodedName = encodeURIComponent(fileName).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  const disposition = `${asDownload ? 'attachment' : 'inline'}; filename="file.pdf"; filename*=UTF-8''${encodedName}`;
  const headers = {
    'Content-Type': 'application/pdf',
    'Content-Disposition': disposition,
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
  };

  if (asDownload && isNewDownload(req, item)) {
    item.downloads = (item.downloads || 0) + 1;
    save();
  }
  headers['X-Download-Count'] = String(item.downloads || 0);

  const range = req.headers.range;
  if (range && /^bytes=\d*-\d*$/.test(range)) {
    const [startRaw, endRaw] = range.replace('bytes=', '').split('-');
    let start = startRaw ? Number(startRaw) : 0;
    let end = endRaw ? Number(endRaw) : stat.size - 1;
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= stat.size) {
      res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
      res.end();
      return;
    }
    end = Math.min(end, stat.size - 1);
    headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
    headers['Content-Length'] = end - start + 1;
    res.writeHead(206, headers);
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  headers['Content-Length'] = stat.size;
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
}

async function handleApi(req, res, url) {
  const pathname = url.pathname.replace(/^\/api/, '').replace(/\/+$/, '') || '/';
  const method = req.method.toUpperCase();

  try {
    // ---------------------------------------------------------------- public
    if (pathname === '/health' && method === 'GET') {
      return sendJson(res, 200, { ok: true, time: Date.now() });
    }

    if (pathname === '/public/stats' && method === 'GET') {
      return sendJson(res, 200, publicStats());
    }

    if (pathname === '/auth/login' && method === 'POST') {
      const ip = clientIp(req);
      rateLimit(`login-ip:${ip}`, 25, 10 * 60 * 1000, 'تلاش‌های ورود بیش از حد مجاز است. چند دقیقه بعد دوباره تلاش کنید.');
      const body = await readJson(req, 64 * 1024);
      const username = str(body.username, { min: 1, max: 32, label: 'نام کاربری' });
      const password = str(body.password, { min: 1, max: 100, label: 'رمز عبور', trim: false });
      rateLimit(`login-user:${ip}:${username.toLocaleLowerCase('fa')}`, 8, 10 * 60 * 1000, 'تلاش‌های ناموفق زیادی انجام شده است. چند دقیقه بعد دوباره تلاش کنید.');

      const user = findUserByUsername(username);
      if (!user || !verifyPassword(password, user.passHash)) {
        throw new ApiError(401, 'نام کاربری یا رمز عبور اشتباه است.');
      }
      if (user.banned) throw new ApiError(403, 'این حساب توسط مدیر سایت مسدود شده است.');
      if (body.admin === true && user.role !== 'admin') {
        throw new ApiError(403, 'ورود به پنل مدیریت فقط برای حساب‌های مدیریتی مجاز است.');
      }
      if (!isUserActive(user)) {
        throw new ApiError(403, 'مدت اشتراک این حساب به پایان رسیده است. برای تمدید با مدیر سایت تماس بگیرید.');
      }

      user.lastLoginAt = Date.now();
      const token = createSession(user);
      const now = Date.now();
      const ttlMs = user.role === 'admin' ? SESSION_TTL_MS : Math.min(SESSION_TTL_MS, Math.max(1000, Number(user.expiresAt) - now));
      rateBuckets.delete(`login-user:${ip}:${username.toLocaleLowerCase('fa')}`);
      res.setHeader('Set-Cookie', sessionCookie(token, Math.floor(ttlMs / 1000)));
      return sendJson(res, 200, { user: publicUser(user) });
    }

    if (pathname === '/auth/logout' && method === 'POST') {
      const db = getDb();
      const token = parseCookies(req).dk_session;
      if (token) {
        db.sessions = db.sessions.filter((s) => s.token !== token);
        save();
      }
      res.setHeader('Set-Cookie', clearSessionCookie());
      return sendJson(res, 200, { ok: true });
    }

    if (pathname === '/me' && method === 'GET') {
      const auth = getAuth(req);
      if (!auth) return sendJson(res, 200, { user: null });
      if (!isUserActive(auth.user)) {
        removeSessionsForUser(auth.user.id);
        save();
        res.setHeader('Set-Cookie', clearSessionCookie());
        return sendJson(res, 200, {
          user: null,
          banned: Boolean(auth.user.banned),
          expired: !auth.user.banned,
        });
      }
      return sendJson(res, 200, { user: publicUser(auth.user) });
    }

    // ---------------------------------------------------------------- admin
    if (pathname === '/admin' || pathname.startsWith('/admin/')) {
      const handled = await adminApi.handle(req, res, {
        pathname: pathname.slice('/admin'.length) || '/',
        method,
        url,
      });
      if (!handled) throw new ApiError(404, 'مسیر مدیریتی مورد نظر پیدا نشد.');
      return;
    }

    // ---------------------------------------------------------- public data
    if (pathname === '/catalog' && method === 'GET') {
      const viewer = requireUser(req);
      return sendJson(res, 200, catalogFor(viewer));
    }

    if (pathname === '/items' && method === 'GET') {
      const viewer = requireUser(req);
      const db = getDb();
      cleanSessions();
      const params = {
        gradeId: url.searchParams.get('gradeId') || '',
        subjectId: url.searchParams.get('subjectId') || '',
        typeId: url.searchParams.get('typeId') || '',
        q: (url.searchParams.get('q') || '').slice(0, 100),
        sort: url.searchParams.get('sort') || 'newest',
        page: url.searchParams.get('page') || 1,
        pageSize: url.searchParams.get('pageSize') || 12,
        mine: url.searchParams.get('mine') === '1',
      };
      return sendJson(res, 200, queryItems(db, params, viewer));
    }

    const itemMatch = pathname.match(/^\/items\/([A-Za-z0-9_-]+)$/);
    if (itemMatch) {
      const db = getDb();
      const item = db.items.find((i) => i.id === itemMatch[1]);
      if (!item) throw new ApiError(404, 'فایل مورد نظر پیدا نشد.');

      if (method === 'GET') {
        requireUser(req);
        return sendJson(res, 200, { item: itemView(item, viewerFor(req)) });
      }

      if (method === 'PATCH') {
        const user = requireAdmin(req);
        const body = await readJson(req, 128 * 1024);
        const gradeId = body.gradeId !== undefined ? String(body.gradeId) : item.gradeId;
        const subjectId = body.subjectId !== undefined ? String(body.subjectId) : item.subjectId;
        const typeId = body.typeId !== undefined ? String(body.typeId) : item.typeId;
        const grade = db.grades.find((g) => g.id === gradeId);
        const subject = db.subjects.find((s) => s.id === subjectId);
        const type = db.types.find((t) => t.id === typeId);
        if (!grade || !subject || !type) throw new ApiError(400, 'پایه، درس یا نوع محتوای انتخاب‌شده معتبر نیست.');
        if (!Array.isArray(subject.gradeIds) || !subject.gradeIds.includes(grade.id)) {
          throw new ApiError(400, 'این درس برای پایه انتخاب‌شده تعریف نشده است.');
        }
        if (body.title !== undefined) item.title = str(body.title, { min: 3, max: 120, label: 'عنوان' });
        if (body.description !== undefined) item.description = str(body.description, { max: 1200, label: 'توضیحات' });
        if (body.teacher !== undefined) item.teacher = str(body.teacher, { max: 60, label: 'نام دبیر' });
        if (body.year !== undefined) item.year = str(body.year, { max: 24, label: 'سال تحصیلی' });
        item.gradeId = gradeId;
        item.subjectId = subjectId;
        item.typeId = typeId;
        save();
        return sendJson(res, 200, { item: itemView(item, user) });
      }

      if (method === 'DELETE') {
        requireAdmin(req);
        try {
          const filePath = path.join(UPLOAD_DIR, item.storedName);
          if (filePath.startsWith(UPLOAD_DIR) && fs.existsSync(filePath)) fs.unlinkSync(filePath);
        } catch (err) {
          console.error('[items] could not remove file', err.message);
        }
        db.items = db.items.filter((i) => i.id !== item.id);
        save();
        return sendJson(res, 200, { ok: true });
      }
    }

    const fileMatch = pathname.match(/^\/items\/([A-Za-z0-9_-]+)\/file$/);
    if (fileMatch && method === 'GET') {
      requireUser(req);
      const db = getDb();
      const item = db.items.find((i) => i.id === fileMatch[1]);
      if (!item) throw new ApiError(404, 'فایل مورد نظر پیدا نشد.');
      const asDownload = url.searchParams.get('download') === '1';
      return streamItemFile(req, res, item, asDownload);
    }

    if (pathname === '/items' && method === 'POST') {
      const user = requireAdmin(req);
      const db = getDb();
      const body = await readJson(req, BODY_LIMIT);
      const grade = db.grades.find((g) => g.id === String(body.gradeId || ''));
      const subject = db.subjects.find((s) => s.id === String(body.subjectId || ''));
      const type = db.types.find((t) => t.id === String(body.typeId || ''));
      if (!grade || !subject || !type) throw new ApiError(400, 'پایه، درس یا نوع محتوای انتخاب‌شده معتبر نیست.');
      if (!Array.isArray(subject.gradeIds) || !subject.gradeIds.includes(grade.id)) {
        throw new ApiError(400, 'این درس برای پایه انتخاب‌شده تعریف نشده است.');
      }

      const title = str(body.title, { min: 3, max: 120, label: 'عنوان' });
      const description = str(body.description || '', { max: 1200, label: 'توضیحات' });
      const teacher = str(body.teacher || '', { max: 60, label: 'نام دبیر' });
      const year = str(body.year || '', { max: 24, label: 'سال تحصیلی' });
      const fileName = sanitizeFileName(body.fileName || 'file.pdf');

      const raw = typeof body.fileData === 'string' ? body.fileData : '';
      if (!raw) throw new ApiError(400, 'فایل PDF را انتخاب کنید.');
      const base64 = raw.replace(/^data:[^;]*;base64,/, '');
      const buffer = Buffer.from(base64, 'base64');
      if (!buffer.length) throw new ApiError(400, 'فایل انتخاب‌شده خالی یا معتبر نیست.');
      if (buffer.length > MAX_UPLOAD_BYTES) throw new ApiError(413, 'حجم فایل نباید بیشتر از ۲۰ مگابایت باشد.');
      if (buffer.subarray(0, 5).toString('latin1') !== '%PDF-') {
        throw new ApiError(400, 'فقط فایل‌های PDF مجاز هستند.');
      }

      const id = newId('it');
      const storedName = `${id}.pdf`;
      fs.writeFileSync(path.join(UPLOAD_DIR, storedName), buffer);

      const item = {
        id,
        title,
        description,
        gradeId: grade.id,
        subjectId: subject.id,
        typeId: type.id,
        teacher,
        year,
        fileName,
        storedName,
        size: buffer.length,
        downloads: 0,
        uploaderId: user.id,
        uploaderName: user.displayName,
        createdAt: Date.now(),
      };
      db.items.push(item);
      save();
      return sendJson(res, 201, { item: itemView(item, user) });
    }

    throw new ApiError(404, 'مسیر مورد نظر پیدا نشد.');
  } catch (err) {
    if (res.headersSent) {
      try {
        res.end();
      } catch {
        /* noop */
      }
      return;
    }
    const status = err instanceof ApiError ? err.status : 500;
    if (status >= 500) console.error('[api]', err);
    sendJson(res, status, {
      error: err instanceof ApiError ? err.message : 'خطای غیرمنتظره‌ای در سرور رخ داد. دوباره تلاش کنید.',
    });
  }
}

module.exports = { handleApi };
