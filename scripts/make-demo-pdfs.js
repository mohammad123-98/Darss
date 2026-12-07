'use strict';

/**
 * Generates the demo PDF files used by the seeded catalogue.
 * Requires Google Chrome / Chromium. Usage: node scripts/make-demo-pdfs.js
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'uploads');
const FONT_DIR = path.join(ROOT, 'public', 'fonts');
fs.mkdirSync(OUT_DIR, { recursive: true });

const CHROME = process.env.CHROME_BIN || ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].find((bin) => {
  try {
    execFileSync('which', [bin], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
});

if (!CHROME) {
  console.error('Chrome/Chromium not found. Set CHROME_BIN.');
  process.exit(1);
}

const demos = [
  {
    file: 'demo-math7-note.pdf',
    subject: 'ریاضی', grade: 'هفتم', type: 'جزوه', color: '#6d5efc', color2: '#a78bfa',
    title: 'فصل اول: اعداد صحیح',
    teacher: 'مریم رضایی',
    intro: 'در این جزوه، مفهوم اعداد صحیح، جمع و تفریق و ضرب و تقسیم آن‌ها را با مثال‌های ساده و تمرین‌های هدفمند مرور می‌کنیم.',
    points: ['مجموعه اعداد صحیح و نمایش آن روی محور', 'جمع و تفریق اعداد صحیح با علامت‌های مختلف', 'ضرب و تقسیم و قانون علامت‌ها', 'حل مسئله‌های ترکیبی و نکات آزمونی'],
    samples: ['حاصل عبارت (−۷) + ۱۲ − (−۳) را به‌دست آورید.', 'اگر a = −۴ و b = ۶ باشد، مقدار a × b + |a| چقدر است؟', 'دمای هوا در یک روز ۵ درجه زیر صفر بود. شب ۸ درجه کاهش یافت. دمای جدید را بنویسید.'],
  },
  {
    file: 'demo-math8-exam.pdf',
    subject: 'ریاضی', grade: 'هشتم', type: 'نمونه سوال', color: '#6d5efc', color2: '#a78bfa',
    title: 'آزمون نوبت اول',
    teacher: 'علی کریمی',
    intro: 'آزمون استاندارد نوبت اول پایه هشتم، شامل سوالات چهارگزینه‌ای، جای خالی و تشریحی از فصل‌های اول تا سوم.',
    points: ['عددهای صحیح و گویا', 'عددهای اول و تجزیه', 'چندضلعی‌ها و زاویه‌ها', 'جمع‌بندی و سوالات ترکیبی'],
    samples: ['کدام گزینه یک عدد گویا نیست؟', 'حاصل ۲/۳ + ۵/۶ را ساده کنید.', 'اندازه هر زاویه داخلی یک هشت‌ضلعی منتظم را حساب کنید.'],
  },
  {
    file: 'demo-math9-exam.pdf',
    subject: 'ریاضی', grade: 'نهم', type: 'نمونه سوال', color: '#6d5efc', color2: '#a78bfa',
    title: 'فصل ۱ تا ۳ — جمع‌بندی',
    teacher: 'سعید موسوی',
    intro: 'مجموعه سوالات طبقه‌بندی‌شده از سه فصل اول ریاضی نهم برای جمع‌بندی و آمادگی آزمون میان‌ترم.',
    points: ['مجموعه‌ها و اعمال روی آن‌ها', 'عددهای حقیقی و رادیکال‌ها', 'استدلال و اثبات در هندسه', 'سوالات چالشی و المپیادی'],
    samples: ['اگر A = {۱,۲,۳} و B = {۳,۴,۵}، مجموعه A ∩ B را بنویسید.', 'ساده کنید: √۷۲ − √۱۸.', 'ثابت کنید مجموع زوایای داخلی هر مثلث ۱۸۰ درجه است.'],
  },
  {
    file: 'demo-science9-note.pdf',
    subject: 'علوم تجربی', grade: 'نهم', type: 'جزوه', color: '#0ea5a0', color2: '#34d399',
    title: 'فصل ۱ و ۲: مواد و رفتار اتم‌ها',
    teacher: 'سارا محمدی',
    intro: 'مرور کامل فصل اول و دوم علوم نهم با جدول‌های جمع‌بندی، شکل‌های مفهومی و نکته‌های مهم آزمون.',
    points: ['مواد و نقش آن‌ها در زندگی', 'اتم‌ها و آرایش الکترونی', 'پیوندهای شیمیایی', 'واکنش‌های شیمیایی و قانون پایستگی جرم'],
    samples: ['تفاوت عنصر و ترکیب را با مثال توضیح دهید.', 'آرایش الکترونی اتم سدیم را بنویسید.', 'در واکنش سوختن متان، کدام مواد فراورده هستند؟'],
  },
  {
    file: 'demo-farsi7-exam.pdf',
    subject: 'فارسی', grade: 'هفتم', type: 'نمونه سوال', color: '#ec4899', color2: '#f9a8d4',
    title: 'آزمون نوبت دوم',
    teacher: 'حسین نوری',
    intro: 'سوالات درس‌به‌درس فارسی هفتم همراه با بخش دستور زبان، آرایه‌های ادبی و مهارت نوشتن.',
    points: ['معنی واژه‌ها و عبارت‌های مهم', 'دستور زبان: جمله و اجزای آن', 'آرایه‌های ادبی', 'درک متن و انشا'],
    samples: ['معنی واژه «فراخ» را بنویسید.', 'در جمله «کتاب را خواندم»، نهاد و مفعول را مشخص کنید.', 'یک بیت از حافظ بنویسید و آرایه آن را توضیح دهید.'],
  },
  {
    file: 'demo-english8-exam.pdf',
    subject: 'زبان انگلیسی', grade: 'هشتم', type: 'نمونه سوال', color: '#0ea5e9', color2: '#7dd3fc',
    title: 'Lessons 1–4',
    teacher: 'نگار احمدی',
    intro: 'Vocabulary, grammar and reading comprehension questions for the first four lessons, with an answer key.',
    points: ['Vocabulary: daily routines and hobbies', 'Grammar: present simple & present continuous', 'Reading comprehension', 'Answer key and scoring guide'],
    samples: ['Choose the correct word: My sister ... to school every day.', 'Put the words in order: usually / I / at 7 / wake up.', 'Read the passage and answer the questions.'],
  },
  {
    file: 'demo-social9-note.pdf',
    subject: 'مطالعات اجتماعی', grade: 'نهم', type: 'جزوه', color: '#f59e0b', color2: '#fcd34d',
    title: 'درس ۱ تا ۶ — خلاصه مفهومی',
    teacher: 'رضا شریفی',
    intro: 'خلاصه درس‌های اول تا ششم مطالعات اجتماعی نهم با نمودار مفهومی و سوالات کوتاه‌پاسخ برای مرور سریع.',
    points: ['سیاره ما، زمین', 'حرکات زمین و تأثیر آن‌ها', 'آب و هوا و اقلیم', 'منابع طبیعی و مسئولیت ما'],
    samples: ['دو مورد از نتایج حرکت انتقالی زمین را بنویسید.', 'تفاوت آب و هوا و اقلیم را توضیح دهید.', 'چرا حفاظت از منابع طبیعی ضروری است؟'],
  },
  {
    file: 'demo-arabic7-note.pdf',
    subject: 'عربی', grade: 'هفتم', type: 'جزوه', color: '#14b8a6', color2: '#5eead4',
    title: 'قواعد و واژگان درس ۱ تا ۵',
    teacher: 'فاطمه عبدی',
    intro: 'آموزش گام‌به‌گام قواعد عربی پایه هفتم با تمرین‌های ترجمه، جدول واژگان و نکته‌های تلفظ.',
    points: ['معرفه و نکره', 'ضمایر منفصل و متصل', 'مؤنث و مذکر', 'ترجمه جمله‌های ساده'],
    samples: ['ترجمه کنید: هذا کِتابٌ مُفیدٌ.', 'ضمیر مناسب را جایگزین کنید: الطالبةُ مُجتهِدةٌ.', 'کلمه ناهماهنگ را مشخص کنید: بیت، مدرسة، کتاب، قلم.'],
  },
  {
    file: 'demo-payam8-exam.pdf',
    subject: 'پیام‌های آسمان', grade: 'هشتم', type: 'نمونه سوال', color: '#8b5cf6', color2: '#c4b5fd',
    title: 'آزمون نوبت اول',
    teacher: 'محمد صادقی',
    intro: 'آزمون نوبت اول پیام‌های آسمان هشتم با سوالات تشریحی، آیات و احادیث و پیام‌های زندگی.',
    points: ['درس‌های ۱ تا ۵', 'معنی آیات و احادیث', 'پیام‌های اخلاقی', 'سوالات تشریحی'],
    samples: ['یکی از نعمت‌های الهی را نام ببرید و شکر آن را توضیح دهید.', 'پیام آیه «وَ بِالوالِدَینِ إِحساناً» چیست؟', 'چرا راست‌گویی در زندگی اهمیت دارد؟'],
  },
];

const faNum = (value) => String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

function html(demo, page) {
  const fontBase = `file://${FONT_DIR}`;
  const points = demo.points.map((p) => `<li>${p}</li>`).join('');
  const samples = demo.samples
    .map((s, i) => `<div class="q"><span class="qnum">${faNum(i + 1)}</span><p>${s}</p></div>`)
    .join('');

  const cover = `
    <section class="page cover">
      <div class="topbar">
        <div class="brand"><span class="logo">د</span><div><b>درس‌خانه</b><small>خانه‌ی جزوه و نمونه سوال</small></div></div>
        <span class="badge">${demo.type}</span>
      </div>
      <div class="cover-body">
        <div class="eyebrow">${demo.grade} · ${demo.subject}</div>
        <h1>${demo.title}</h1>
        <p class="intro">${demo.intro}</p>
        <div class="meta">
          <div><small>دبیر</small><b>${demo.teacher}</b></div>
          <div><small>پایه</small><b>${demo.grade}</b></div>
          <div><small>سال تحصیلی</small><b>۱۴۰۳-۱۴۰۴</b></div>
        </div>
        <div class="chips">${demo.points.map((p) => `<span>${p}</span>`).join('')}</div>
      </div>
      <div class="cover-foot">
        <span>darskhaneh.ir</span>
        <span>صفحه ۱</span>
      </div>
    </section>`;

  const content = `
    <section class="page">
      <div class="head">
        <div><small>${demo.grade} · ${demo.subject}</small><h2>${demo.title}</h2></div>
        <span class="badge light">${demo.type}</span>
      </div>
      <div class="callout"><b>در این ${demo.type} می‌خوانید:</b><ul>${points}</ul></div>
      <h3>نمونه سوال‌ها</h3>
      <div class="questions">${samples}</div>
      <div class="note">
        <b>نکته:</b> این فایل نمونه است و برای آشنایی با محیط درس‌خانه تهیه شده است. فایل‌های واقعی را می‌توانید از طریق دکمه «افزودن فایل» بارگذاری کنید.
      </div>
      <div class="foot"><span>درس‌خانه — خانه‌ی جزوه و نمونه سوال</span><span>صفحه ${faNum(page)}</span></div>
    </section>`;

  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><style>
    @font-face{font-family:Vazirmatn;src:url('${fontBase}/Vazirmatn-Regular.woff2') format('woff2');font-weight:400}
    @font-face{font-family:Vazirmatn;src:url('${fontBase}/Vazirmatn-Bold.woff2') format('woff2');font-weight:700}
    *{box-sizing:border-box;margin:0;padding:0}
    @page{size:A4;margin:0}
    body{font-family:Vazirmatn,sans-serif;color:#1e1b3a;background:#fff}
    .page{width:210mm;height:297mm;padding:18mm 16mm;position:relative;page-break-after:always;overflow:hidden}
    .page:last-child{page-break-after:auto}
    .cover{background:linear-gradient(150deg,#f7f5ff 0%,#ffffff 55%,#f0fdfa 100%);display:flex;flex-direction:column}
    .topbar{display:flex;align-items:center;justify-content:space-between;padding-bottom:10mm;border-bottom:1px solid #e6e3f5}
    .brand{display:flex;align-items:center;gap:10px}
    .logo{width:42px;height:42px;border-radius:13px;background:linear-gradient(135deg,${demo.color},${demo.color2});color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:22px}
    .brand b{font-size:17px;display:block}
    .brand small{color:#7c7896;font-size:10px}
    .badge{background:${demo.color}1a;color:${demo.color};border:1px solid ${demo.color}33;padding:7px 16px;border-radius:999px;font-size:11px;font-weight:700}
    .badge.light{background:#f4f2ff;color:#5b4bdb;border-color:#e2ddff}
    .cover-body{margin-top:26mm;flex:1}
    .eyebrow{color:${demo.color};font-weight:700;font-size:13px;letter-spacing:.5px;margin-bottom:10px}
    h1{font-size:38px;line-height:1.45;letter-spacing:-.5px;max-width:150mm}
    .intro{color:#5f5b78;font-size:13.5px;line-height:2;margin-top:16px;max-width:155mm}
    .meta{display:flex;gap:12px;margin-top:26px}
    .meta div{background:#fff;border:1px solid #ece9fa;border-radius:14px;padding:12px 18px;min-width:42mm;box-shadow:0 6px 20px #5b4bdb0a}
    .meta small{display:block;color:#9893b0;font-size:10px;margin-bottom:3px}
    .meta b{font-size:13px}
    .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:26px}
    .chips span{background:#fff;border:1px solid #e9e6f7;color:#4d4869;padding:7px 12px;border-radius:9px;font-size:10.5px}
    .cover-foot,.foot{display:flex;justify-content:space-between;color:#9b96b2;font-size:10px;border-top:1px solid #eae7f6;padding-top:6mm}
    .head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid #eae7f6;padding-bottom:8mm;margin-bottom:10mm}
    .head small{color:${demo.color};font-weight:700;font-size:11px}
    .head h2{font-size:24px;margin-top:5px}
    .callout{background:#f8f6ff;border:1px solid #e8e3ff;border-radius:16px;padding:16px 20px;margin-bottom:12mm}
    .callout b{font-size:13px;color:#4c3fd6}
    .callout ul{margin:10px 0 0 0;padding-right:18px;columns:2;column-gap:24px}
    .callout li{font-size:11px;color:#575370;line-height:2.1}
    h3{font-size:16px;margin-bottom:6mm;color:#26213f}
    .questions{display:flex;flex-direction:column;gap:5mm}
    .q{display:flex;gap:10px;align-items:flex-start;border:1px solid #eeebf8;border-radius:12px;padding:11px 14px}
    .qnum{width:22px;height:22px;border-radius:7px;background:${demo.color}18;color:${demo.color};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex:0 0 auto;margin-top:1px}
    .q p{font-size:11.5px;line-height:1.9;color:#3d3958}
    .note{margin-top:10mm;background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:12px 16px;font-size:10.5px;line-height:1.9;color:#78550a}
    .foot{position:absolute;bottom:12mm;left:16mm;right:16mm}
  </style></head><body>${cover}${content}</body></html>`;
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'darskhaneh-'));
for (const demo of demos) {
  const htmlPath = path.join(tmp, `${demo.file}.html`);
  const outPath = path.join(OUT_DIR, demo.file);
  fs.writeFileSync(htmlPath, html(demo, 2), 'utf8');
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--no-pdf-header-footer',
      '--virtual-time-budget=1500',
      `--print-to-pdf=${outPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: 'pipe' }
  );
  const size = fs.statSync(outPath).size;
  console.log(`✓ ${demo.file} (${(size / 1024).toFixed(1)} KB)`);
}
console.log(`\n${demos.length} demo PDFs generated in uploads/.`);
