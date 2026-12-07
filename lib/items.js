'use strict';

const { getDb } = require('./store');
const { norm } = require('./http');

function itemView(item, viewer) {
  const db = getDb();
  const grade = db.grades.find((g) => g.id === item.gradeId) || null;
  const subject = db.subjects.find((s) => s.id === item.subjectId) || null;
  const type = db.types.find((t) => t.id === item.typeId) || null;
  const isAdmin = viewer && viewer.role === 'admin';
  return {
    id: item.id,
    title: item.title,
    description: item.description || '',
    teacher: item.teacher || '',
    year: item.year || '',
    fileName: item.fileName,
    size: item.size || 0,
    downloads: item.downloads || 0,
    createdAt: item.createdAt,
    uploader: { id: item.uploaderId || null, name: item.uploaderName || 'مدیر درس‌خانه' },
    grade: grade
      ? { id: grade.id, title: grade.title, short: grade.short, numeral: grade.numeral, color1: grade.color1, color2: grade.color2 }
      : { id: item.gradeId, title: 'پایه حذف‌شده', short: '', numeral: '؟', color1: '#64748b', color2: '#94a3b8' },
    subject: subject ? { id: subject.id, title: subject.title, icon: subject.icon } : { id: item.subjectId, title: 'درس حذف‌شده', icon: '📄' },
    type: type ? { id: type.id, title: type.title, icon: type.icon } : { id: item.typeId, title: 'دسته حذف‌شده', icon: '📄' },
    isDemo: Boolean(item.demo),
    canEdit: Boolean(isAdmin),
    canDelete: Boolean(isAdmin),
  };
}

function matchesQuery(item, terms, db) {
  if (!terms.length) return true;
  const grade = db.grades.find((g) => g.id === item.gradeId);
  const subject = db.subjects.find((s) => s.id === item.subjectId);
  const type = db.types.find((t) => t.id === item.typeId);
  const haystack = norm(
    [
      item.title,
      item.description,
      item.teacher,
      item.year,
      item.uploaderName,
      item.fileName,
      grade && grade.title,
      subject && subject.title,
      type && type.title,
    ]
      .filter(Boolean)
      .join(' ')
  );
  return terms.every((term) => haystack.includes(term));
}

function queryItems(db, params = {}, viewer = null) {
  let list = db.items.slice();

  if (params.mine) {
    list = viewer ? list.filter((item) => item.uploaderId === viewer.id) : [];
  }
  if (params.gradeId) list = list.filter((item) => item.gradeId === params.gradeId);
  if (params.subjectId) list = list.filter((item) => item.subjectId === params.subjectId);
  if (params.typeId) list = list.filter((item) => item.typeId === params.typeId);

  const terms = norm(params.q || '').split(' ').filter(Boolean).slice(0, 8);
  if (terms.length) list = list.filter((item) => matchesQuery(item, terms, db));

  const sort = params.sort || 'newest';
  if (sort === 'downloads') {
    list.sort((a, b) => (b.downloads || 0) - (a.downloads || 0) || b.createdAt - a.createdAt);
  } else if (sort === 'title') {
    list.sort((a, b) => String(a.title).localeCompare(String(b.title), 'fa'));
  } else if (sort === 'oldest') {
    list.sort((a, b) => a.createdAt - b.createdAt);
  } else {
    list.sort((a, b) => b.createdAt - a.createdAt);
  }

  const total = list.length;
  const pageSize = Math.min(Math.max(Number(params.pageSize) || 12, 1), 60);
  const pages = Math.max(Math.ceil(total / pageSize), 1);
  const page = Math.min(Math.max(Number(params.page) || 1, 1), pages);
  const start = (page - 1) * pageSize;
  const items = list.slice(start, start + pageSize).map((item) => itemView(item, viewer));

  return { items, total, page, pages, pageSize };
}

function buildCounts(items) {
  const byGrade = {};
  const bySubject = {};
  const byType = {};
  const byGradeSubject = {};
  const byGradeSubjectType = {};
  for (const item of items) {
    const g = item.gradeId;
    const s = item.subjectId;
    const t = item.typeId;
    byGrade[g] = (byGrade[g] || 0) + 1;
    bySubject[s] = (bySubject[s] || 0) + 1;
    byType[t] = (byType[t] || 0) + 1;
    byGradeSubject[`${g}|${s}`] = (byGradeSubject[`${g}|${s}`] || 0) + 1;
    byGradeSubjectType[`${g}|${s}|${t}`] = (byGradeSubjectType[`${g}|${s}|${t}`] || 0) + 1;
  }
  return { byGrade, bySubject, byType, byGradeSubject, byGradeSubjectType };
}

function totals(db) {
  const now = Date.now();
  const normalUsers = db.users.filter((u) => u.role !== 'admin');
  const activeUsers = normalUsers.filter((u) => !u.banned && !u.disabled && Number(u.expiresAt) > now);
  const expiredUsers = normalUsers.filter((u) => !u.banned && !u.disabled && !(Number(u.expiresAt) > now));
  return {
    items: db.items.length,
    downloads: db.items.reduce((sum, item) => sum + (item.downloads || 0), 0),
    users: normalUsers.length,
    activeUsers: activeUsers.length,
    expiredUsers: expiredUsers.length,
    admins: db.users.filter((u) => u.role === 'admin').length,
    banned: db.users.filter((u) => u.banned).length,
    subjects: db.subjects.length,
    grades: db.grades.length,
    types: db.types.length,
    storage: db.items.reduce((sum, item) => sum + (item.size || 0), 0),
  };
}

module.exports = { itemView, queryItems, buildCounts, totals };
