'use strict';

const {
  ApiError,
  sendJson,
  readJson,
  requireAdmin,
  publicUser,
  norm,
  isValidColor,
  str,
  int,
} = require('./http');
const {
  getDb,
  save,
  findUserById,
  findUserByUsername,
  newUserId,
  removeSessionsForUser,
} = require('./store');
const { decryptText, hashPassword, encryptText, newId } = require('./security');
const { itemView, queryItems, totals } = require('./items');

function adminUserView(user) {
  const db = getDb();
  const view = publicUser(user);
  return {
    ...view,
    password: user.passEnc ? decryptText(user.passEnc) : null,
    itemCount: db.items.filter((i) => i.uploaderId === user.id).length,
    bannedAt: user.bannedAt || null,
    expiresAt: user.role === 'admin' ? null : user.expiresAt || null,
    subscriptionDays: user.subscriptionDays || null,
    status: user.banned ? 'banned' : view.expired ? 'expired' : 'active',
  };
}

function countItems(predicate) {
  return getDb().items.filter(predicate).length;
}

function ensureColors(body, fallback1, fallback2) {
  return {
    color1: isValidColor(body.color1) ? body.color1 : fallback1,
    color2: isValidColor(body.color2) ? body.color2 : fallback2,
  };
}

function uniqueGradeIds(value) {
  if (!Array.isArray(value) || !value.length) throw new ApiError(400, 'حداقل یک پایه تحصیلی انتخاب کنید.');
  const db = getDb();
  const ids = [...new Set(value.map((v) => String(v)))];
  for (const id of ids) {
    if (!db.grades.some((g) => g.id === id)) throw new ApiError(400, 'پایه انتخاب‌شده معتبر نیست.');
  }
  return ids;
}

async function handle(req, res, ctx) {
  const { pathname, method, url } = ctx;
  if (method === 'OPTIONS') return true;

  req.authUser = requireAdmin(req);
  const db = getDb();

  // ------------------------------------------------------------- dashboard
  if (pathname === '/overview' && method === 'GET') {
    const byGrade = [...db.grades]
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((g) => ({ id: g.id, title: g.title, short: g.short, color1: g.color1, color2: g.color2, count: countItems((i) => i.gradeId === g.id) }));
    const bySubject = [...db.subjects]
      .map((s) => ({ id: s.id, title: s.title, icon: s.icon, count: countItems((i) => i.subjectId === s.id) }))
      .sort((a, b) => b.count - a.count);
    const byType = [...db.types]
      .map((t) => ({ id: t.id, title: t.title, icon: t.icon, color: t.color, count: countItems((i) => i.typeId === t.id) }));

    const days = [];
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);
    for (let i = 6; i >= 0; i -= 1) {
      const start = dayStart.getTime() - i * 86400000;
      const end = start + 86400000;
      days.push({
        date: start,
        count: db.items.filter((item) => item.createdAt >= start && item.createdAt < end).length,
      });
    }

    const todayStart = dayStart.getTime();
    return sendJson(res, 200, {
      stats: {
        ...totals(db),
        todayUploads: db.items.filter((i) => i.createdAt >= todayStart).length,
        storage: db.items.reduce((sum, i) => sum + (i.size || 0), 0),
      },
      byGrade,
      bySubject,
      byType,
      last7: days,
      recentItems: [...db.items].sort((a, b) => b.createdAt - a.createdAt).slice(0, 6).map((i) => itemView(i, req.authUser)),
      recentUsers: [...db.users]
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 6)
        .map((u) => ({
          ...publicUser(u),
          itemCount: db.items.filter((i) => i.uploaderId === u.id).length,
        })),
      topItems: [...db.items].sort((a, b) => (b.downloads || 0) - (a.downloads || 0)).slice(0, 5).map((i) => itemView(i, req.authUser)),
    });
  }

  // ----------------------------------------------------------------- users
  if (pathname === '/users' && method === 'POST') {
    const body = await readJson(req, 64 * 1024);
    if (body.role !== undefined && body.role !== 'admin' && body.role !== 'user') {
      throw new ApiError(400, 'نقش حساب معتبر نیست.');
    }
    const role = body.role === 'user' ? 'user' : 'admin';
    const username = str(body.username, { min: 3, max: 32, label: 'نام کاربری' });
    if (!/^[A-Za-z0-9_.\-\u0600-\u06FF]+$/.test(username)) {
      throw new ApiError(400, 'نام کاربری فقط می‌تواند شامل حروف فارسی یا انگلیسی، عدد، نقطه، خط تیره و زیرخط باشد.');
    }
    const displayName = str(body.displayName || username, { min: 2, max: 40, label: 'نام و نام خانوادگی' });
    const password = str(body.password, { min: 6, max: 100, label: 'رمز عبور', trim: false });
    if (findUserByUsername(username)) throw new ApiError(409, 'این نام کاربری قبلاً ثبت شده است.');

    let expiresAt = null;
    let subscriptionDays = null;
    if (role === 'user') {
      subscriptionDays = int(body.days, { min: 1, max: 3650, label: 'مدت اشتراک' });
      expiresAt = Date.now() + subscriptionDays * 24 * 60 * 60 * 1000;
    }

    const user = {
      id: newUserId(),
      username,
      displayName,
      role,
      passHash: hashPassword(password),
      passEnc: encryptText(password),
      banned: false,
      subscriptionDays,
      expiresAt,
      createdAt: Date.now(),
      lastLoginAt: null,
    };
    db.users.push(user);
    save();
    return sendJson(res, 201, { user: adminUserView(user) });
  }

  if (pathname === '/users' && method === 'GET') {
    const q = norm(url.searchParams.get('q') || '');
    let users = [...db.users].sort((a, b) => b.createdAt - a.createdAt);
    if (q) {
      users = users.filter((u) => norm(`${u.username} ${u.displayName}`).includes(q));
    }
    const views = users.map(adminUserView);
    return sendJson(res, 200, {
      users: views,
      total: views.length,
      admins: db.users.filter((u) => u.role === 'admin').length,
      usersCount: db.users.filter((u) => u.role !== 'admin').length,
      active: views.filter((u) => u.status === 'active').length,
      expired: views.filter((u) => u.status === 'expired').length,
      banned: views.filter((u) => u.status === 'banned').length,
    });
  }

  const userMatch = pathname.match(/^\/users\/([A-Za-z0-9_-]+)$/);
  if (userMatch && method === 'PATCH') {
    const target = findUserById(userMatch[1]);
    if (!target) throw new ApiError(404, 'کاربر مورد نظر پیدا نشد.');
    const body = await readJson(req, 64 * 1024);
    const me = req.authUser;

    if (body.displayName !== undefined) {
      target.displayName = str(body.displayName, { min: 2, max: 40, label: 'نام و نام خانوادگی' });
    }

    if (body.role !== undefined) {
      const role = String(body.role);
      if (role !== target.role) {
        throw new ApiError(400, 'نقش حساب قابل تغییر نیست؛ برای دسترسی جدید یک حساب تازه بسازید.');
      }
    }

    if (body.banned !== undefined) {
      const banned = Boolean(body.banned);
      if (banned && target.id === me.id) throw new ApiError(400, 'نمی‌توانید حساب خودتان را مسدود کنید.');
      target.banned = banned;
      target.bannedAt = banned ? Date.now() : null;
      if (banned) removeSessionsForUser(target.id);
    }

    save();
    return sendJson(res, 200, { user: adminUserView(target) });
  }

  if (userMatch && method === 'DELETE') {
    const target = findUserById(userMatch[1]);
    if (!target) throw new ApiError(404, 'کاربر مورد نظر پیدا نشد.');
    if (target.id === req.authUser.id) throw new ApiError(400, 'نمی‌توانید حساب خودتان را حذف کنید.');
    if (target.role === 'admin' && db.users.filter((u) => u.role === 'admin').length <= 1) {
      throw new ApiError(400, 'حداقل یک مدیر باید در سایت باقی بماند.');
    }
    removeSessionsForUser(target.id);
    for (const item of db.items) {
      if (item.uploaderId === target.id) item.uploaderId = null;
    }
    db.users = db.users.filter((u) => u.id !== target.id);
    save();
    return sendJson(res, 200, { ok: true });
  }

  const subscriptionMatch = pathname.match(/^\/users\/([A-Za-z0-9_-]+)\/subscription$/);
  if (subscriptionMatch && method === 'POST') {
    const target = findUserById(subscriptionMatch[1]);
    if (!target) throw new ApiError(404, 'کاربر مورد نظر پیدا نشد.');
    if (target.role === 'admin') throw new ApiError(400, 'حساب‌های مدیریتی محدودیت زمانی ندارند.');
    const body = await readJson(req, 64 * 1024);
    const days = int(body.days, { min: 1, max: 3650, label: 'مدت اشتراک' });
    const now = Date.now();
    const base = Math.max(now, Number(target.expiresAt) || 0);
    target.expiresAt = base + days * 24 * 60 * 60 * 1000;
    target.subscriptionDays = days;
    target.disabled = false;
    save();
    return sendJson(res, 200, { user: adminUserView(target) });
  }

  const passwordMatch = pathname.match(/^\/users\/([A-Za-z0-9_-]+)\/password$/);
  if (passwordMatch && method === 'POST') {
    const target = findUserById(passwordMatch[1]);
    if (!target) throw new ApiError(404, 'کاربر مورد نظر پیدا نشد.');
    const body = await readJson(req, 64 * 1024);
    const password = str(body.password, { min: 6, max: 100, label: 'رمز عبور جدید', trim: false });
    target.passHash = hashPassword(password);
    target.passEnc = encryptText(password);
    removeSessionsForUser(target.id);
    save();
    return sendJson(res, 200, { ok: true, password });
  }

  // ---------------------------------------------------------------- grades
  if (pathname === '/grades' && method === 'POST') {
    const body = await readJson(req, 64 * 1024);
    const title = str(body.title, { min: 2, max: 40, label: 'عنوان پایه' });
    const short = str(body.short || title.replace('پایه', '').trim(), { min: 1, max: 20, label: 'عنوان کوتاه' });
    const numeral = str(body.numeral || short, { min: 1, max: 4, label: 'عدد پایه' });
    const description = str(body.description || '', { max: 200, label: 'توضیح کوتاه' });
    const colors = ensureColors(body, '#6d5efc', '#a78bfa');
    const order = int(body.order, { min: 0, max: 999, label: 'ترتیب', fallback: db.grades.length + 1 });
    const grade = { id: newId('g'), title, short, numeral, description, ...colors, order };
    db.grades.push(grade);
    save();
    return sendJson(res, 201, { grade });
  }

  const gradeMatch = pathname.match(/^\/grades\/([A-Za-z0-9_-]+)$/);
  if (gradeMatch) {
    const grade = db.grades.find((g) => g.id === gradeMatch[1]);
    if (!grade) throw new ApiError(404, 'پایه مورد نظر پیدا نشد.');

    if (method === 'PATCH') {
      const body = await readJson(req, 64 * 1024);
      if (body.title !== undefined) grade.title = str(body.title, { min: 2, max: 40, label: 'عنوان پایه' });
      if (body.short !== undefined) grade.short = str(body.short, { min: 1, max: 20, label: 'عنوان کوتاه' });
      if (body.numeral !== undefined) grade.numeral = str(body.numeral, { min: 1, max: 4, label: 'عدد پایه' });
      if (body.description !== undefined) grade.description = str(body.description, { max: 200, label: 'توضیح کوتاه' });
      if (body.order !== undefined) grade.order = int(body.order, { min: 0, max: 999, label: 'ترتیب' });
      if (body.color1 !== undefined && isValidColor(body.color1)) grade.color1 = body.color1;
      if (body.color2 !== undefined && isValidColor(body.color2)) grade.color2 = body.color2;
      save();
      return sendJson(res, 200, { grade });
    }

    if (method === 'DELETE') {
      const used = countItems((i) => i.gradeId === grade.id);
      if (used > 0) throw new ApiError(409, `این پایه ${used} فایل دارد. ابتدا فایل‌ها را حذف یا جابه‌جا کنید.`);
      db.grades = db.grades.filter((g) => g.id !== grade.id);
      for (const subject of db.subjects) {
        subject.gradeIds = subject.gradeIds.filter((id) => id !== grade.id);
      }
      db.subjects = db.subjects.filter((s) => s.gradeIds.length > 0);
      save();
      return sendJson(res, 200, { ok: true });
    }
  }

  // -------------------------------------------------------------- subjects
  if (pathname === '/subjects' && method === 'POST') {
    const body = await readJson(req, 64 * 1024);
    const title = str(body.title, { min: 2, max: 40, label: 'نام درس' });
    const icon = str(body.icon || '📘', { min: 1, max: 8, label: 'آیکون' });
    const gradeIds = uniqueGradeIds(body.gradeIds);
    const order = int(body.order, { min: 0, max: 999, label: 'ترتیب', fallback: db.subjects.length + 1 });
    const subject = { id: newId('s'), title, icon, gradeIds, order };
    db.subjects.push(subject);
    save();
    return sendJson(res, 201, { subject });
  }

  const subjectMatch = pathname.match(/^\/subjects\/([A-Za-z0-9_-]+)$/);
  if (subjectMatch) {
    const subject = db.subjects.find((s) => s.id === subjectMatch[1]);
    if (!subject) throw new ApiError(404, 'درس مورد نظر پیدا نشد.');

    if (method === 'PATCH') {
      const body = await readJson(req, 64 * 1024);
      if (body.title !== undefined) subject.title = str(body.title, { min: 2, max: 40, label: 'نام درس' });
      if (body.icon !== undefined) subject.icon = str(body.icon, { min: 1, max: 8, label: 'آیکون' });
      if (body.order !== undefined) subject.order = int(body.order, { min: 0, max: 999, label: 'ترتیب' });
      if (body.gradeIds !== undefined) {
        const gradeIds = uniqueGradeIds(body.gradeIds);
        const removed = subject.gradeIds.filter((id) => !gradeIds.includes(id));
        for (const gradeId of removed) {
          const count = countItems((i) => i.subjectId === subject.id && i.gradeId === gradeId);
          if (count > 0) {
            const grade = db.grades.find((g) => g.id === gradeId);
            throw new ApiError(409, `این درس در ${grade ? grade.title : 'پایه'} دارای ${count} فایل است؛ ابتدا فایل‌ها را جابه‌جا یا حذف کنید.`);
          }
        }
        subject.gradeIds = gradeIds;
      }
      save();
      return sendJson(res, 200, { subject });
    }

    if (method === 'DELETE') {
      const used = countItems((i) => i.subjectId === subject.id);
      if (used > 0) throw new ApiError(409, `این درس ${used} فایل دارد. ابتدا فایل‌ها را حذف یا جابه‌جا کنید.`);
      db.subjects = db.subjects.filter((s) => s.id !== subject.id);
      save();
      return sendJson(res, 200, { ok: true });
    }
  }

  // ----------------------------------------------------------------- types
  if (pathname === '/types' && method === 'POST') {
    const body = await readJson(req, 64 * 1024);
    const title = str(body.title, { min: 2, max: 40, label: 'نام دسته' });
    const icon = str(body.icon || '📄', { min: 1, max: 8, label: 'آیکون' });
    const description = str(body.description || '', { max: 160, label: 'توضیح کوتاه' });
    const color = isValidColor(body.color) ? body.color : '#6d5efc';
    const order = int(body.order, { min: 0, max: 999, label: 'ترتیب', fallback: db.types.length + 1 });
    const type = { id: newId('t'), title, icon, description, color, order };
    db.types.push(type);
    save();
    return sendJson(res, 201, { type });
  }

  const typeMatch = pathname.match(/^\/types\/([A-Za-z0-9_-]+)$/);
  if (typeMatch) {
    const type = db.types.find((t) => t.id === typeMatch[1]);
    if (!type) throw new ApiError(404, 'دسته مورد نظر پیدا نشد.');

    if (method === 'PATCH') {
      const body = await readJson(req, 64 * 1024);
      if (body.title !== undefined) type.title = str(body.title, { min: 2, max: 40, label: 'نام دسته' });
      if (body.icon !== undefined) type.icon = str(body.icon, { min: 1, max: 8, label: 'آیکون' });
      if (body.description !== undefined) type.description = str(body.description, { max: 160, label: 'توضیح کوتاه' });
      if (body.color !== undefined && isValidColor(body.color)) type.color = body.color;
      if (body.order !== undefined) type.order = int(body.order, { min: 0, max: 999, label: 'ترتیب' });
      save();
      return sendJson(res, 200, { type });
    }

    if (method === 'DELETE') {
      const used = countItems((i) => i.typeId === type.id);
      if (used > 0) throw new ApiError(409, `این دسته ${used} فایل دارد. ابتدا فایل‌ها را حذف یا جابه‌جا کنید.`);
      db.types = db.types.filter((t) => t.id !== type.id);
      save();
      return sendJson(res, 200, { ok: true });
    }
  }

  // ----------------------------------------------------------------- items
  if (pathname === '/items' && method === 'GET') {
    const params = {
      gradeId: url.searchParams.get('gradeId') || '',
      subjectId: url.searchParams.get('subjectId') || '',
      typeId: url.searchParams.get('typeId') || '',
      q: (url.searchParams.get('q') || '').slice(0, 100),
      sort: url.searchParams.get('sort') || 'newest',
      page: url.searchParams.get('page') || 1,
      pageSize: Math.min(Number(url.searchParams.get('pageSize')) || 30, 200),
    };
    return sendJson(res, 200, queryItems(db, params, req.authUser));
  }

  return false;
}

module.exports = { handle };
