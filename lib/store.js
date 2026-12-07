'use strict';

const fs = require('fs');
const path = require('path');
const { loadKey, hashPassword, encryptText, newId } = require('./security');

const ROOT = path.join(__dirname, '..');
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(ROOT, 'data');
const UPLOAD_DIR = process.env.UPLOAD_DIR ? path.resolve(process.env.UPLOAD_DIR) : path.join(ROOT, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'db.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
loadKey(DATA_DIR);

const state = {
  db: null,
};

function defaultDb() {
  return {
    version: 1,
    createdAt: Date.now(),
    users: [],
    sessions: [],
    grades: [],
    subjects: [],
    types: [],
    items: [],
    meta: { demoSeeded: false },
  };
}

function load() {
  let db;
  if (fs.existsSync(DB_FILE)) {
    try {
      db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    } catch (err) {
      const backup = `${DB_FILE}.broken-${Date.now()}`;
      fs.copyFileSync(DB_FILE, backup);
      console.error(`[store] db.json was corrupted, backup saved to ${backup}`);
      db = defaultDb();
    }
  } else {
    db = defaultDb();
  }

  // Small, forward-compatible normalisation.
  for (const key of ['users', 'sessions', 'grades', 'subjects', 'types', 'items']) {
    if (!Array.isArray(db[key])) db[key] = [];
  }
  if (!db.meta || typeof db.meta !== 'object') db.meta = {};
  state.db = db;
  seed(db);
  save();
  return db;
}

function save() {
  if (!state.db) return;
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(state.db, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}

function seed(db) {
  if (!db.users.length) {
    const now = Date.now();
    db.users.push({
      id: 'u_admin',
      username: 'admin',
      displayName: 'مدیر درس‌خانه',
      role: 'admin',
      passHash: hashPassword('admin1234'),
      passEnc: encryptText('admin1234'),
      banned: false,
      expiresAt: null,
      createdAt: now,
      lastLoginAt: null,
    });
  }

  if (!db.grades.length) {
    db.grades.push(
      {
        id: 'g7',
        title: 'پایه هفتم',
        short: 'هفتم',
        numeral: '۷',
        description: 'اولین قدم در متوسطه اول؛ پایه‌ای برای ساختن آینده.',
        color1: '#6d5efc',
        color2: '#a78bfa',
        order: 1,
      },
      {
        id: 'g8',
        title: 'پایه هشتم',
        short: 'هشتم',
        numeral: '۸',
        description: 'یک سال پر از تجربه، تمرین و یادگیری عمیق‌تر.',
        color1: '#0ea5a0',
        color2: '#34d399',
        order: 2,
      },
      {
        id: 'g9',
        title: 'پایه نهم',
        short: 'نهم',
        numeral: '۹',
        description: 'سال انتخاب مسیر؛ آماده‌سازی برای دوره متوسطه دوم.',
        color1: '#f59e0b',
        color2: '#fb7185',
        order: 3,
      }
    );
  }

  if (!db.types.length) {
    db.types.push(
      {
        id: 't_exam',
        title: 'نمونه سوال',
        icon: '📝',
        slug: 'exam',
        description: 'آزمون‌ها و نمونه سوال‌های امتحانی همراه با پاسخ',
        color: '#6d5efc',
        order: 1,
      },
      {
        id: 't_note',
        title: 'جزوه',
        icon: '📚',
        slug: 'note',
        description: 'خلاصه درس‌ها، نکته‌ها و جزوه‌های دست‌نویس',
        color: '#0ea5a0',
        order: 2,
      }
    );
  }

  if (!db.subjects.length) {
    const all = ['g7', 'g8', 'g9'];
    const subjects = [
      ['s_math', 'ریاضی', '📐', all, 1],
      ['s_science', 'علوم تجربی', '🔬', all, 2],
      ['s_farsi', 'فارسی', '📖', all, 3],
      ['s_arabic', 'عربی', '🕌', all, 4],
      ['s_english', 'زبان انگلیسی', '🔤', all, 5],
      ['s_social', 'مطالعات اجتماعی', '🌍', all, 6],
      ['s_payam', 'پیام‌های آسمان', '🕊️', all, 7],
      ['s_quran', 'قرآن', '📿', all, 8],
      ['s_defa', 'آمادگی دفاعی', '🎖️', ['g9'], 9],
      ['s_tadbir', 'تفکر و سبک زندگی', '🧠', ['g7', 'g8'], 10],
    ];
    for (const [id, title, icon, gradeIds, order] of subjects) {
      db.subjects.push({ id, title, icon, gradeIds: [...gradeIds], order });
    }
  }

  if (!db.meta.demoSeeded) {
    db.meta.demoSeeded = true;
    seedDemoItems(db);
  }
}

function daysAgo(n) {
  return Date.now() - n * 24 * 60 * 60 * 1000;
}

function demoItem(db, cfg) {
  const filePath = path.join(UPLOAD_DIR, cfg.storedName);
  if (!fs.existsSync(filePath)) return;
  const stat = fs.statSync(filePath);
  db.items.push({
    id: cfg.id,
    title: cfg.title,
    description: cfg.description,
    gradeId: cfg.gradeId,
    subjectId: cfg.subjectId,
    typeId: cfg.typeId,
    teacher: cfg.teacher,
    year: '۱۴۰۳-۱۴۰۴',
    fileName: cfg.fileName,
    storedName: cfg.storedName,
    size: stat.size,
    downloads: cfg.downloads,
    uploaderId: 'u_admin',
    uploaderName: 'مدیر درس‌خانه',
    createdAt: daysAgo(cfg.daysAgo),
    demo: true,
  });
}

function seedDemoItems(db) {
  const demos = [
    {
      id: 'it_demo01',
      title: 'جزوه فصل اول ریاضی هفتم — اعداد صحیح',
      description: 'خلاصه کامل فصل اول همراه با نکته‌های تستی، مثال‌های حل‌شده و تمرین‌های پایان فصل.',
      gradeId: 'g7',
      subjectId: 's_math',
      typeId: 't_note',
      teacher: 'مریم رضایی',
      fileName: 'جزوه-فصل-اول-ریاضی-هفتم.pdf',
      storedName: 'demo-math7-note.pdf',
      downloads: 328,
      daysAgo: 2,
    },
    {
      id: 'it_demo02',
      title: 'نمونه سوال ریاضی هشتم — نوبت اول',
      description: 'آزمون استاندارد نوبت اول با ۲۰ سوال تشریحی و چهارگزینه‌ای، مطابق بودجه‌بندی کتاب درسی.',
      gradeId: 'g8',
      subjectId: 's_math',
      typeId: 't_exam',
      teacher: 'علی کریمی',
      fileName: 'نمونه-سوال-ریاضی-هشتم-نوبت-اول.pdf',
      storedName: 'demo-math8-exam.pdf',
      downloads: 512,
      daysAgo: 5,
    },
    {
      id: 'it_demo03',
      title: 'نمونه سوال ریاضی نهم — فصل ۱ تا ۳',
      description: 'مجموعه سوالات طبقه‌بندی‌شده از سه فصل اول، مناسب برای جمع‌بندی و آمادگی آزمون.',
      gradeId: 'g9',
      subjectId: 's_math',
      typeId: 't_exam',
      teacher: 'سعید موسوی',
      fileName: 'نمونه-سوال-ریاضی-نهم.pdf',
      storedName: 'demo-math9-exam.pdf',
      downloads: 407,
      daysAgo: 9,
    },
    {
      id: 'it_demo04',
      title: 'جزوه علوم تجربی نهم — فصل ۱ و ۲',
      description: 'مواد و نقش آن‌ها در زندگی، رفتار اتم‌ها و نکات مهم آزمون با جدول‌های جمع‌بندی.',
      gradeId: 'g9',
      subjectId: 's_science',
      typeId: 't_note',
      teacher: 'سارا محمدی',
      fileName: 'جزوه-علوم-نهم.pdf',
      storedName: 'demo-science9-note.pdf',
      downloads: 289,
      daysAgo: 1,
    },
    {
      id: 'it_demo05',
      title: 'نمونه سوال فارسی هفتم — نوبت دوم',
      description: 'سوالات درس‌به‌درس فارسی هفتم همراه با بخش دستور زبان، آرایه‌ها و انشا.',
      gradeId: 'g7',
      subjectId: 's_farsi',
      typeId: 't_exam',
      teacher: 'حسین نوری',
      fileName: 'نمونه-سوال-فارسی-هفتم.pdf',
      storedName: 'demo-farsi7-exam.pdf',
      downloads: 356,
      daysAgo: 8,
    },
    {
      id: 'it_demo06',
      title: 'نمونه سوال زبان انگلیسی هشتم — درس ۱ تا ۴',
      description: 'سوالات واژگان، گرامر و درک مطلب درس‌های اول تا چهارم با کلید پاسخ.',
      gradeId: 'g8',
      subjectId: 's_english',
      typeId: 't_exam',
      teacher: 'نگار احمدی',
      fileName: 'نمونه-سوال-انگلیسی-هشتم.pdf',
      storedName: 'demo-english8-exam.pdf',
      downloads: 231,
      daysAgo: 3,
    },
    {
      id: 'it_demo07',
      title: 'جزوه مطالعات اجتماعی نهم — درس ۱ تا ۶',
      description: 'خلاصه درس‌ها با نمودار مفهومی، نکته‌های مهم و سوالات کوتاه‌پاسخ برای مرور سریع.',
      gradeId: 'g9',
      subjectId: 's_social',
      typeId: 't_note',
      teacher: 'رضا شریفی',
      fileName: 'جزوه-مطالعات-اجتماعی-نهم.pdf',
      storedName: 'demo-social9-note.pdf',
      downloads: 194,
      daysAgo: 6,
    },
    {
      id: 'it_demo08',
      title: 'جزوه عربی هفتم — قواعد و واژگان درس ۱ تا ۵',
      description: 'آموزش گام‌به‌گام قواعد عربی پایه هفتم با تمرین‌های ترجمه و جدول واژگان.',
      gradeId: 'g7',
      subjectId: 's_arabic',
      typeId: 't_note',
      teacher: 'فاطمه عبدی',
      fileName: 'جزوه-عربی-هفتم.pdf',
      storedName: 'demo-arabic7-note.pdf',
      downloads: 176,
      daysAgo: 4,
    },
    {
      id: 'it_demo09',
      title: 'نمونه سوال پیام‌های آسمان هشتم — نوبت اول',
      description: 'آزمون نوبت اول پیام‌های آسمان هشتم با سوالات تشریحی و آیات و احادیث.',
      gradeId: 'g8',
      subjectId: 's_payam',
      typeId: 't_exam',
      teacher: 'محمد صادقی',
      fileName: 'نمونه-سوال-پیام-آسمان-هشتم.pdf',
      storedName: 'demo-payam8-exam.pdf',
      downloads: 143,
      daysAgo: 7,
    },
  ];
  for (const demo of demos) demoItem(db, demo);
}

function getDb() {
  if (!state.db) load();
  return state.db;
}

function findUserByUsername(username) {
  const needle = String(username || '').trim().toLocaleLowerCase('fa');
  return getDb().users.find((u) => String(u.username).toLocaleLowerCase('fa') === needle);
}

function findUserById(id) {
  return getDb().users.find((u) => u.id === id);
}

/**
 * Admins never expire. Normal users are only active while their paid
 * subscription window is open and the account is not banned/disabled.
 */
function isUserActive(user, now = Date.now()) {
  if (!user || user.banned) return false;
  if (user.role === 'admin') return true;
  if (user.disabled) return false;
  return Number(user.expiresAt) > now;
}

function newUserId() {
  return newId('u');
}

function removeSessionsForUser(userId) {
  const db = getDb();
  db.sessions = db.sessions.filter((s) => s.userId !== userId);
}

function cleanSessions() {
  const db = getDb();
  const now = Date.now();
  const before = db.sessions.length;
  db.sessions = db.sessions.filter((s) => s.expiresAt > now);
  if (db.sessions.length !== before) save();
}

module.exports = {
  ROOT,
  DATA_DIR,
  UPLOAD_DIR,
  DB_FILE,
  load,
  save,
  getDb,
  findUserByUsername,
  findUserById,
  newUserId,
  isUserActive,
  removeSessionsForUser,
  cleanSessions,
};
