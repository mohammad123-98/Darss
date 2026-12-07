/* ==========================================================================
   درس‌خانه — admin panel client
   ========================================================================== */
(() => {
  'use strict';

  const app = document.getElementById('admin-app');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');

  /* ------------------------------------------------------------------ icons */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
    upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    download: '<path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="m3 3 18 18"/><path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-2.4 3.4"/><path d="M6.2 6.2C3.6 7.9 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.8-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    moon: '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 21a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18.5 14.5A6.5 6.5 0 0 1 22 21"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 15H6L5 6"/><path d="M10 11v6M14 11v6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="m5 13 4 4L19 7"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9"/><path d="m17 6 3 3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8Z"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    sparkles: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8Z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9Z"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    external: '<path d="M14 3h7v7"/><path d="M21 3 11 13"/><path d="M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/>',
    alert: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    graduation: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 9v6"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
    'hard-drive': '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 4v7h10V4"/><path d="M7 16h.01M11 16h.01"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    save: '<path d="M5 3h11l5 5v13H3V3Z"/><path d="M7 3v6h8V3"/><path d="M7 21v-7h10v7"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    'user-plus': '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
  };

  const EMOJIS = ['📘', '📗', '📕', '📙', '📓', '📔', '📒', '📚', '✏️', '🖊️', '📝', '🧮', '📐', '🔬', '🧪', '🧬', '🌍', '🗺️', '🕌', '📖', '🧠', '💡', '🎯', '🗂️', '📄', '📑', '🧾', '💻', '🎨', '🎵', '⚽', '🗣️', '🕋', '🧭', '🪐', '🔢'];
  const PALETTE = ['#6d5efc', '#0ea5a0', '#f59e0b', '#ec4899', '#0ea5e9', '#8b5cf6', '#14b8a6', '#f43f5e', '#6366f1', '#84cc16'];

  /* ------------------------------------------------------------------ state */
  const state = {
    user: null,
    catalog: null,
    publicStats: null,
    routeSeq: 0,
    users: null,
    content: null,
    contentPage: 1,
    contentQuery: { q: '', gradeId: '', subjectId: '', typeId: '', sort: 'newest' },
    usersQuery: '',
    overview: null,
  };

  /* ---------------------------------------------------------------- helpers */
  function icon(name, cls = '') {
    return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  const faDigits = (value) => String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  const nf = new Intl.NumberFormat('fa-IR');
  const num = (value) => nf.format(Number(value) || 0);
  const dateFmt = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' });
  const dayFmt = new Intl.DateTimeFormat('fa-IR', { weekday: 'short' });
  const fullDateFmt = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  function formatDate(ts) {
    if (!ts) return '—';
    try {
      return dateFmt.format(new Date(ts));
    } catch {
      return '—';
    }
  }

  function formatFullDate(ts) {
    if (!ts) return '—';
    try {
      return fullDateFmt.format(new Date(ts));
    } catch {
      return '—';
    }
  }

  function timeAgo(ts) {
    const diff = Date.now() - Number(ts || 0);
    if (!ts) return '—';
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'همین حالا';
    if (mins < 60) return `${num(mins)} دقیقه پیش`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${num(hours)} ساعت پیش`;
    const days = Math.floor(hours / 24);
    if (days < 31) return `${num(days)} روز پیش`;
    return formatDate(ts);
  }

  function formatSize(bytes) {
    const b = Number(bytes) || 0;
    if (b < 1024) return `${num(b)} بایت`;
    if (b < 1024 * 1024) return `${num((b / 1024).toFixed(b > 100 * 1024 ? 0 : 1))} کیلوبایت`;
    if (b < 1024 * 1024 * 1024) return `${num((b / (1024 * 1024)).toFixed(1))} مگابایت`;
    return `${num((b / (1024 * 1024 * 1024)).toFixed(2))} گیگابایت`;
  }

  function initials(name) {
    const clean = String(name || '').trim();
    return clean ? clean.charAt(0) : 'م';
  }

  function faYear() {
    try {
      return new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());
    } catch {
      return '۱۴۰۴';
    }
  }

  function typeTint(type) {
    return type && /^#[0-9a-f]{6}$/i.test(type.color || '') ? type.color : '#6d5efc';
  }

  function setButtonLoading(btn, loading, text = 'لطفاً صبر کنید…') {
    if (!btn) return;
    if (loading) {
      if (!btn.dataset.original) btn.dataset.original = btn.innerHTML;
      btn.disabled = true;
      btn.classList.add('is-loading');
      btn.innerHTML = `<span class="spinner spinner-sm"></span><span>${esc(text)}</span>`;
    } else {
      btn.disabled = false;
      btn.classList.remove('is-loading');
      if (btn.dataset.original) {
        btn.innerHTML = btn.dataset.original;
        delete btn.dataset.original;
      }
    }
  }

  function showFormMessage(el, message, type = 'error') {
    if (!el) return;
    if (!message) {
      el.innerHTML = '';
      return;
    }
    el.innerHTML = `<div class="${type === 'success' ? 'form-success' : 'form-error'}">${icon(type === 'success' ? 'check' : 'alert')}<span>${esc(message)}</span></div>`;
  }

  async function api(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    let body;
    if (options.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(options.body);
    }
    const res = await fetch(`/api${path}`, {
      method: options.method || 'GET',
      credentials: 'same-origin',
      headers,
      body,
      signal: options.signal,
    });
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    if (!res.ok) {
      const err = new Error((data && data.error) || 'خطای غیرمنتظره‌ای رخ داد.');
      err.status = res.status;
      throw err;
    }
    return data || {};
  }

  /* ------------------------------------------------------------- theme + toast */
  function themeIcon() {
    return icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon');
  }

  function updateThemeButtons() {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.innerHTML = themeIcon();
      const dark = document.documentElement.dataset.theme === 'dark';
      btn.title = dark ? 'حالت روشن' : 'حالت شب';
      btn.setAttribute('aria-label', btn.title);
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', document.documentElement.dataset.theme === 'dark' ? '#0b0a16' : '#f7f6fb');
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('dk-theme', next);
    } catch {
      /* ignore */
    }
    updateThemeButtons();
  }

  function toast(message, type = 'success') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const iconName = type === 'error' ? 'alert' : type === 'info' ? 'info' : 'check';
    el.innerHTML = `${icon(iconName)}<span>${esc(message)}</span>`;
    toastRoot.appendChild(el);
    setTimeout(() => {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 260);
    }, 4300);
  }

  /* ---------------------------------------------------------------- modals */
  const modalStack = [];

  function openModal(html, options = {}) {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `<div class="modal ${options.size || ''}" role="dialog" aria-modal="true">${html}</div>`;
    modalRoot.appendChild(backdrop);
    document.body.classList.add('modal-open');
    const previousFocus = document.activeElement;
    let closed = false;
    const entry = { backdrop, close };

    function close() {
      if (closed) return;
      closed = true;
      backdrop.remove();
      const index = modalStack.indexOf(entry);
      if (index !== -1) modalStack.splice(index, 1);
      if (!modalStack.length) document.body.classList.remove('modal-open');
      if (previousFocus && typeof previousFocus.focus === 'function') {
        try {
          previousFocus.focus({ preventScroll: true });
        } catch {
          /* ignore */
        }
      }
      if (options.onClose) options.onClose();
    }

    modalStack.push(entry);
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) close();
    });
    setTimeout(() => {
      const target = backdrop.querySelector('[autofocus], .modal-close, input:not([type="file"]), button');
      if (target) target.focus({ preventScroll: true });
    }, 30);
    return { el: backdrop, close };
  }

  function closeTopModal() {
    if (modalStack.length) modalStack[modalStack.length - 1].close();
  }

  function closeAllModals() {
    while (modalStack.length) modalStack[modalStack.length - 1].close();
  }

  function confirmDialog({ title, message, confirmText = 'تأیید', cancelText = 'انصراف', danger = true }) {
    return new Promise((resolve) => {
      let settled = false;
      const modal = openModal(
        `<div class="modal-body">
          <div class="confirm-icon">${icon(danger ? 'alert' : 'info')}</div>
          <h3 class="modal-title">${esc(title)}</h3>
          <p class="modal-text mt-1">${message}</p>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-confirm autofocus>${esc(confirmText)}</button>
          <button type="button" class="btn btn-ghost" data-cancel>${esc(cancelText)}</button>
        </div>`,
        {
          size: 'modal-sm',
          onClose: () => {
            if (!settled) {
              settled = true;
              resolve(false);
            }
          },
        }
      );
      modal.el.querySelector('[data-confirm]').addEventListener('click', () => {
        settled = true;
        modal.close();
        resolve(true);
      });
      modal.el.querySelector('[data-cancel]').addEventListener('click', () => {
        settled = true;
        modal.close();
        resolve(false);
      });
    });
  }

  /* ------------------------------------------------------------- auth screen */
  async function renderLogin(notice = '') {
    closeAllModals();
    state.user = null;
    state.catalog = null;
    document.title = 'ورود مدیر | درس‌خانه';
    try {
      state.publicStats = await api('/public/stats');
    } catch {
      state.publicStats = null;
    }
    const stats = (state.publicStats && state.publicStats.stats) || {};
    const grades = (state.publicStats && state.publicStats.grades) || [];

    app.innerHTML = `
      <div class="admin-login">
        <section class="admin-login-showcase">
          <div class="admin-showcase-brand">
            <a class="brand brand-light" href="/" aria-label="درس‌خانه">
              <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none"><path d="M6 8.5A2.5 2.5 0 0 1 8.5 6H16v20H8.5A2.5 2.5 0 0 1 6 23.5v-15Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 6h7.5A2.5 2.5 0 0 1 26 8.5v15a2.5 2.5 0 0 1-2.5 2.5H16V6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 12h2.5M10 16h2.5M19.5 12H22M19.5 16H22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              </span>
              <span class="brand-text"><b>درس‌خانه</b><small>خانه‌ی جزوه و نمونه سوال</small></span>
            </a>
            <span class="admin-showcase-pill">${icon('shield')} پنل مدیریت</span>
          </div>

          <div class="admin-showcase-copy">
            <span class="admin-showcase-kicker">${icon('sparkles')} مرکز فرمان درس‌خانه</span>
            <h1>مدیریت یکپارچه‌ی<br><span>محتوا و کاربران</span></h1>
            <p>همه چیز در یک نگاه: فایل‌ها را بررسی کن، کاربران را مدیریت کن و دسته‌بندی‌های درس‌خانه را دقیق و مرتب نگه دار.</p>
            <ul class="admin-showcase-features">
              <li><span class="tick">${icon('check')}</span> مدیریت کامل فایل‌ها و نمونه‌سوال‌ها</li>
              <li><span class="tick">${icon('check')}</span> کنترل کاربران، دسترسی‌ها و مسدودسازی</li>
              <li><span class="tick">${icon('check')}</span> ساخت و ویرایش پایه‌ها، درس‌ها و دسته‌ها</li>
            </ul>
            <div class="admin-showcase-stats">
              <div class="admin-showcase-stat"><b>${num(stats.items || 0)}</b><small>فایل منتشرشده</small></div>
              <div class="admin-showcase-stat"><b>${num(stats.admins || 0)}</b><small>مدیر فعال</small></div>
              <div class="admin-showcase-stat"><b>${num(grades.length || 3)}</b><small>پایه تحصیلی</small></div>
            </div>
          </div>

          <div class="admin-showcase-foot">
            <span>دسترسی محدود · فقط مدیران مجاز</span>
            <span>© ${faYear()} درس‌خانه</span>
          </div>
        </section>

        <section class="admin-login-panel">
          <div style="width:min(430px,100%)">
            <div class="admin-login-mobile-brand">
              <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none"><path d="M6 8.5A2.5 2.5 0 0 1 8.5 6H16v20H8.5A2.5 2.5 0 0 1 6 23.5v-15Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 6h7.5A2.5 2.5 0 0 1 26 8.5v15a2.5 2.5 0 0 1-2.5 2.5H16V6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
              </span>
              <span class="brand-text"><b>درس‌خانه</b><small>پنل مدیریت</small></span>
            </div>
            <div class="admin-login-card">
              <div class="admin-login-icon">${icon('shield')}</div>
              <h1>ورود به پنل مدیریت</h1>
              <p>برای ادامه، نام کاربری و رمز عبور حساب مدیریتی خود را وارد کنید.</p>
              <form class="admin-login-form" id="admin-login-form" novalidate>
                <div class="field">
                  <label for="admin-username">نام کاربری مدیر</label>
                  <div class="input-wrap">
                    ${icon('user', 'input-icon')}
                    <input class="input has-icon" id="admin-username" name="username" type="text" autocomplete="username" placeholder="نام کاربری" maxlength="32" dir="auto" required autofocus>
                  </div>
                </div>
                <div class="field">
                  <label for="admin-password">رمز عبور</label>
                  <div class="input-wrap">
                    ${icon('lock', 'input-icon')}
                    <input class="input has-icon has-action" id="admin-password" name="password" type="password" autocomplete="current-password" placeholder="رمز عبور" maxlength="100" required>
                    <button type="button" class="input-action" data-action="toggle-password" data-target="admin-password" aria-label="نمایش رمز عبور">${icon('eye')}</button>
                  </div>
                </div>
                <div id="admin-login-error">${notice ? `<div class="form-error">${icon('alert')}<span>${esc(notice)}</span></div>` : ''}</div>
                <button class="btn btn-primary btn-lg btn-block" type="submit">
                  <span>ورود به پنل</span>
                  ${icon('arrow-left')}
                </button>
              </form>
              <div class="admin-login-note">${icon('lock')}<span>این صفحه مخصوص مدیران است. همه‌ی نشست‌ها و فعالیت‌های مدیریتی ثبت می‌شوند.</span></div>
              <a class="admin-login-back" href="/">${icon('arrow-right')} بازگشت به سایت درس‌خانه</a>
              <div class="admin-login-foot">درس‌خانه · پنل مدیریت · ${faYear()}</div>
            </div>
          </div>
        </section>
      </div>`;
    updateThemeButtons();
  }

  async function submitLogin(form) {
    const fd = new FormData(form);
    const username = String(fd.get('username') || '').trim();
    const password = String(fd.get('password') || '');
    const errorBox = document.getElementById('admin-login-error');
    const btn = form.querySelector('[type="submit"]');
    showFormMessage(errorBox, '');
    if (!username || !password) {
      showFormMessage(errorBox, 'نام کاربری و رمز عبور را وارد کنید.');
      return;
    }
    setButtonLoading(btn, true, 'در حال بررسی دسترسی…');
    try {
      const data = await api('/auth/login', { method: 'POST', body: { username, password, admin: true } });
      state.user = data.user;
      state.catalog = await api('/catalog');
      history.replaceState(null, '', '#/overview');
      renderShell();
      await route();
      toast(`${state.user.displayName} عزیز، خوش برگشتی!`);
    } catch (err) {
      showFormMessage(errorBox, err.message || 'ورود به پنل مدیریت انجام نشد.');
      setButtonLoading(btn, false);
    }
  }

  /* -------------------------------------------------------------- app shell */
  function renderShell() {
    const user = state.user;
    const c = state.catalog || { grades: [], subjects: [], types: [], stats: {} };
    const counts = c.counts || {};
    const totalItems = (c.stats && c.stats.items) || 0;
    const totalUsers = ((c.stats && c.stats.users) || 0) + ((c.stats && c.stats.admins) || 0);

    app.innerHTML = `
      <div class="admin-shell" id="admin-shell">
        <aside class="admin-sidebar" aria-label="منوی مدیریت">
          <a class="brand brand-light" href="#/overview" aria-label="پنل مدیریت درس‌خانه">
            <span class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none"><path d="M6 8.5A2.5 2.5 0 0 1 8.5 6H16v20H8.5A2.5 2.5 0 0 1 6 23.5v-15Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 6h7.5A2.5 2.5 0 0 1 26 8.5v15a2.5 2.5 0 0 1-2.5 2.5H16V6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 12h2.5M10 16h2.5M19.5 12H22M19.5 16H22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </span>
            <span class="brand-text"><b>درس‌خانه</b><small>پنل مدیریت</small></span>
          </a>
          <button type="button" class="admin-sidebar-close" data-action="close-sidebar" aria-label="بستن منو" title="بستن منو">${icon('close')}</button>
          <span class="admin-sidebar-tag">${icon('shield')} دسترسی مدیر کل</span>

          <div class="admin-workspace">
            <span class="admin-workspace-avatar">${esc(initials(user.displayName))}</span>
            <div style="min-width:0">
              <b>${esc(user.displayName)}</b>
              <small>@${esc(user.username)}</small>
            </div>
            <span class="status-dot" title="آنلاین"></span>
          </div>

          <div class="admin-nav-group">
            <span class="admin-nav-label">مدیریت</span>
            <nav class="admin-nav">
              <a href="#/overview" data-nav="overview">${icon('grid')} داشبورد</a>
              <a href="#/users" data-nav="users">${icon('users')} کاربران <span class="admin-nav-count">${num(totalUsers)}</span></a>
              <a href="#/content" data-nav="content">${icon('file-text')} محتوا <span class="admin-nav-count">${num(totalItems)}</span></a>
            </nav>
          </div>

          <div class="admin-nav-group">
            <span class="admin-nav-label">دسته‌بندی‌ها</span>
            <nav class="admin-nav">
              <a href="#/grades" data-nav="grades">${icon('graduation')} پایه‌ها <span class="admin-nav-count">${num(c.grades.length)}</span></a>
              <a href="#/subjects" data-nav="subjects">${icon('book')} درس‌ها <span class="admin-nav-count">${num(c.subjects.length)}</span></a>
              <a href="#/types" data-nav="types">${icon('layers')} دسته‌ها <span class="admin-nav-count">${num(c.types.length)}</span></a>
            </nav>
          </div>

          <div class="admin-sidebar-foot">
            <div class="admin-side-card">
              <b>${icon('sparkles')} نکته‌ی مدیریتی</b>
              <p>پیش از حذف یک پایه یا درس، فایل‌های آن را جابه‌جا کنید تا محتوای کاربران از دست نرود.</p>
              <a href="/" target="_blank" rel="noopener">${icon('external')} مشاهده‌ی سایت</a>
            </div>
            <div class="admin-user-card">
              <span class="avatar">${esc(initials(user.displayName))}</span>
              <div style="min-width:0">
                <b>${esc(user.displayName)}</b>
                <small>@${esc(user.username)}</small>
              </div>
              <button type="button" data-action="logout" title="خروج از حساب" aria-label="خروج از حساب">${icon('logout')}</button>
            </div>
          </div>
        </aside>

        <div class="admin-sidebar-overlay" data-action="close-sidebar" aria-hidden="true"></div>

        <div class="admin-main">
          <header class="admin-topbar">
            <button class="admin-menu-btn" data-action="open-sidebar" aria-label="باز کردن منو">${icon('menu')}</button>
            <div class="admin-topbar-title">
              <small>پنل مدیریت درس‌خانه</small>
              <b id="admin-page-title">داشبورد</b>
            </div>
            <div class="admin-topbar-actions">
              <span class="admin-topbar-date">${icon('calendar')} ${esc(formatFullDate(Date.now()))}</span>
              <button class="icon-btn" data-theme-toggle data-action="theme" title="حالت شب" aria-label="تغییر حالت نمایش"></button>
              <a class="btn btn-soft btn-sm" href="/" target="_blank" rel="noopener">${icon('external')} <span>مشاهده سایت</span></a>
              <button class="icon-btn" data-action="logout" title="خروج از حساب" aria-label="خروج از حساب">${icon('logout')}</button>
            </div>
          </header>
          <main class="admin-content" id="admin-view" tabindex="-1"></main>
        </div>
      </div>`;
    updateThemeButtons();
    setActiveNav();
  }

  function setActiveNav() {
    const raw = location.hash.replace(/^#/, '') || '/overview';
    const active = raw.split('/').filter(Boolean)[0] || 'overview';
    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.classList.toggle('active', link.dataset.nav === active);
    });
    const titles = {
      overview: 'داشبورد',
      users: 'مدیریت کاربران',
      content: 'مدیریت محتوا',
      grades: 'پایه‌های تحصیلی',
      subjects: 'درس‌ها',
      types: 'دسته‌های محتوا',
    };
    const titleEl = document.getElementById('admin-page-title');
    if (titleEl) titleEl.textContent = titles[active] || 'پنل مدیریت';
  }

  function openSidebar() {
    const shell = document.getElementById('admin-shell');
    if (shell) shell.classList.add('sidebar-open');
  }

  function closeSidebar() {
    const shell = document.getElementById('admin-shell');
    if (shell) shell.classList.remove('sidebar-open');
  }

  async function doLogout() {
    try {
      await api('/auth/logout', { method: 'POST' });
    } catch {
      /* ignore */
    }
    closeSidebar();
    history.replaceState(null, '', '/admin');
    await renderLogin();
    toast('از پنل مدیریت خارج شدی.', 'info');
  }

  async function refreshCatalog() {
    state.catalog = await api('/catalog');
    return state.catalog;
  }

  /* ----------------------------------------------------------------- router */
  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/overview';
    const [pathPart, queryPart] = raw.split('?');
    return {
      path: pathPart || '/overview',
      parts: pathPart.split('/').filter(Boolean),
      query: new URLSearchParams(queryPart || ''),
    };
  }

  function loaderHtml() {
    return `<div class="a-loading"><span class="spinner"></span><span>در حال بارگذاری اطلاعات…</span></div>`;
  }

  function errorView(err) {
    return `<div class="a-empty">
      <div class="a-empty-icon">${icon('alert')}</div>
      <h3>مشکلی پیش آمد</h3>
      <p>${esc((err && err.message) || 'بارگذاری این بخش ممکن نشد.')}</p>
      <button class="btn btn-primary" data-action="retry">${icon('refresh')} تلاش دوباره</button>
    </div>`;
  }

  async function route() {
    if (!state.user) return;
    const view = document.getElementById('admin-view');
    if (!view) return;
    const seq = ++state.routeSeq;
    const { parts } = parseHash();
    const section = parts[0] || 'overview';
    setActiveNav();
    closeSidebar();
    view.innerHTML = loaderHtml();
    try {
      if (section === 'overview') await renderOverview(view, seq);
      else if (section === 'users') await renderUsers(view, seq);
      else if (section === 'content') await renderContent(view, seq);
      else if (section === 'grades') await renderGrades(view, seq);
      else if (section === 'subjects') await renderSubjects(view, seq);
      else if (section === 'types') await renderTypes(view, seq);
      else view.innerHTML = notFoundView();
    } catch (err) {
      if (seq !== state.routeSeq) return;
      if (err.status === 401 || err.status === 403) {
        await renderLogin('نشست مدیریتی معتبر نیست. دوباره وارد شوید.');
        return;
      }
      view.innerHTML = errorView(err);
    }
    if (seq === state.routeSeq) window.scrollTo(0, 0);
  }

  function notFoundView() {
    return `<div class="a-empty">
      <div class="a-empty-icon">${icon('search')}</div>
      <h3>این بخش پیدا نشد</h3>
      <p>ممکن است آدرس تغییر کرده باشد یا این صفحه وجود نداشته باشد.</p>
      <a class="btn btn-primary" href="#/overview">${icon('grid')} بازگشت به داشبورد</a>
    </div>`;
  }

  /* ---------------------------------------------------------------- boot */
  async function init() {
    bindGlobal();
    try {
      const me = await api('/me');
      if (me.user && me.user.role === 'admin') {
        state.user = me.user;
        try {
          state.catalog = await api('/catalog');
        } catch (err) {
          state.catalog = { grades: [], subjects: [], types: [], counts: {}, stats: {} };
        }
        if (!location.hash) history.replaceState(null, '', '#/overview');
        renderShell();
        await route();
      } else {
        await renderLogin(me.user ? 'این حساب دسترسی مدیریت ندارد. با حساب مدیر وارد شوید.' : '');
      }
    } catch (err) {
      await renderLogin('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.');
    }
  }

  /* ==========================================================================
     Shared fragments
     ========================================================================== */
  function pageHead({ eyebrow = '', title, desc = '', actions = '' }) {
    return `<div class="a-page-head">
      <div>
        ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}
        <h1>${esc(title)}</h1>
        ${desc ? `<p>${esc(desc)}</p>` : ''}
      </div>
      ${actions ? `<div class="a-page-actions">${actions}</div>` : ''}
    </div>`;
  }

  function emptyState({ iconName = 'folder', title, text, action = '' }) {
    return `<div class="a-empty">
      <div class="a-empty-icon">${icon(iconName)}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
      ${action}
    </div>`;
  }

  function roleBadge(user) {
    return user.role === 'admin'
      ? `<span class="badge admin">${icon('shield')} مدیر</span>`
      : `<span class="badge">${icon('user')} کاربر عادی</span>`;
  }

  function statusBadge(user) {
    if (user.banned || user.status === 'banned') return '<span class="badge danger">مسدود</span>';
    if (user.status === 'expired' || user.expired) return '<span class="badge warn">اشتراک تمام‌شده</span>';
    return '<span class="badge ok">فعال</span>';
  }

  function remainingDays(expiresAt) {
    if (!expiresAt) return null;
    return Math.ceil((Number(expiresAt) - Date.now()) / 86400000);
  }

  function expiryCell(user) {
    if (user.role === 'admin') return '<span class="a-muted">بدون محدودیت</span>';
    if (!user.expiresAt) return '<span class="a-muted">تعیین نشده</span>';
    const days = remainingDays(user.expiresAt);
    if (days !== null && days <= 0) return `<span class="a-expiry is-expired">${esc(formatDate(user.expiresAt))}<small>منقضی شده</small></span>`;
    return `<span class="a-expiry">${esc(formatDate(user.expiresAt))}<small>${num(days)} روز باقی‌مانده</small></span>`;
  }

  function userCell(user, sub = '') {
    return `<div class="a-user-cell">
      <span class="avatar">${esc(initials(user.displayName))}</span>
      <div style="min-width:0">
        <b>${esc(user.displayName)}</b>
        <small>@${esc(user.username)}${sub ? ` · ${esc(sub)}` : ''}</small>
      </div>
    </div>`;
  }

  function itemTitleCell(item) {
    return `<div class="cell-title">
      <span class="a-file-ico">PDF</span>
      <div style="min-width:0">
        <b title="${esc(item.title)}">${esc(item.title)}</b>
        <small>${esc(item.fileName)} · ${formatSize(item.size)}</small>
      </div>
    </div>`;
  }

  function contentActions(item, { compact = false } = {}) {
    return `<div class="a-actions">
      <button type="button" class="a-icon-btn" data-content-action="preview" data-id="${esc(item.id)}" title="پیش‌نمایش فایل" aria-label="پیش‌نمایش فایل">${icon('eye')}</button>
      <button type="button" class="a-icon-btn" data-content-action="edit" data-id="${esc(item.id)}" title="ویرایش اطلاعات" aria-label="ویرایش فایل">${icon('edit')}</button>
      ${
        compact
          ? ''
          : `<button type="button" class="a-icon-btn danger" data-content-action="delete" data-id="${esc(item.id)}" title="حذف فایل" aria-label="حذف فایل">${icon('trash')}</button>`
      }
    </div>`;
  }

  function itemTableRow(item, { dateLabel = 'تاریخ' } = {}) {
    return `<tr>
      <td>${itemTitleCell(item)}</td>
      <td><span class="badge">${esc(item.grade.title)}</span></td>
      <td class="a-nowrap">${esc(item.subject.icon)} ${esc(item.subject.title)}</td>
      <td><span class="badge" style="--dot:${esc(typeTint(item.type))}">${esc(item.type.icon)} ${esc(item.type.title)}</span></td>
      <td>${userCell({ displayName: item.uploader.name, username: item.uploader.id ? 'کاربر' : 'حذف‌شده' })}</td>
      <td class="a-nowrap">${num(item.downloads)}</td>
      <td class="a-nowrap" title="${esc(dateLabel)}">${esc(timeAgo(item.createdAt))}</td>
      <td>${contentActions(item)}</td>
    </tr>`;
  }

  /* ==========================================================================
     Dashboard
     ========================================================================== */
  async function renderOverview(view, seq) {
    const data = await api('/admin/overview');
    if (seq !== state.routeSeq) return;
    state.overview = data;
    const s = data.stats || {};
    const total = Number(s.items) || 0;
    const maxDay = Math.max(...data.last7.map((d) => d.count), 1);
    const last7Total = data.last7.reduce((sum, d) => sum + d.count, 0);
    const today = data.last7[data.last7.length - 1] || { count: 0 };
    const typeTotal = data.byType.reduce((sum, t) => sum + t.count, 0);

    let acc = 0;
    const donutSegments = data.byType
      .filter((t) => t.count > 0)
      .map((t) => {
        const from = acc;
        acc += (t.count / (typeTotal || 1)) * 360;
        return `${typeTint(t)} ${from}deg ${acc}deg`;
      });
    const donutBg = donutSegments.length ? `conic-gradient(${donutSegments.join(', ')})` : 'conic-gradient(var(--line) 0 360deg)';

    const gradeMax = Math.max(...data.byGrade.map((g) => g.count), 1);

    view.innerHTML = `
      ${pageHead({
        eyebrow: `${icon('sparkles')} خوش برگشتی، ${esc(state.user.displayName)}`,
        title: 'داشبورد مدیریت',
        desc: 'وضعیت کلی درس‌خانه، آخرین فعالیت‌ها و دسترسی سریع به بخش‌های مدیریتی.',
        actions: `
          <a class="btn btn-soft" href="#/users">${icon('users')} مدیریت کاربران</a>
          <a class="btn btn-primary" href="#/content">${icon('file-text')} مدیریت محتوا</a>`,
      })}

      <section class="a-hero">
        <div class="a-hero-copy">
          <span class="a-hero-eyebrow">${icon('sparkles')} درس‌خانه در یک نگاه</span>
          <h2>همه چیز مرتب است؛<br><span>${num(s.todayUploads || 0)} فایل</span> امروز به درس‌خانه اضافه شده.</h2>
          <p>از اینجا می‌توانی فایل‌های تازه را بررسی کنی، وضعیت کاربران را ببینی و دسته‌بندی‌ها را متناسب با نیاز دانش‌آموزان به‌روز نگه داری.</p>
          <div class="a-hero-actions">
            <a class="btn btn-light" href="#/content">${icon('file-text')} بررسی فایل‌ها</a>
            <a class="btn btn-ghost-light" href="#/grades">${icon('graduation')} مدیریت پایه‌ها</a>
          </div>
        </div>
        <div class="a-hero-stats">
          <div class="a-hero-stat">
            ${icon('upload')}
            <div>
              <b>${num(s.todayUploads || 0)}</b>
              <small>آپلود امروز</small>
            </div>
            <span class="trend">${icon('trend')} ${num(last7Total)} در ۷ روز</span>
          </div>
          <div class="a-hero-stat">
            <b>${num(total)}</b>
            <small>فایل منتشرشده</small>
          </div>
          <div class="a-hero-stat">
            <b>${num(s.downloads || 0)}</b>
            <small>دانلود کل</small>
          </div>
          <div class="a-hero-stat">
            <b>${num(s.users || 0)}</b>
            <small>کاربر عادی</small>
          </div>
          <div class="a-hero-stat">
            <b>${num(s.admins || 0)}</b>
            <small>مدیر</small>
          </div>
        </div>
      </section>

      <div class="a-kpis">
        <div class="a-kpi" style="--tint:var(--brand)">
          <span class="a-kpi-icon">${icon('file-text')}</span>
          <div>
            <b>${num(total)}</b>
            <small>کل فایل‌ها</small>
            <span class="a-kpi-sub">${icon('upload')} ${num(today.count)} فایل امروز</span>
          </div>
        </div>
        <div class="a-kpi" style="--tint:var(--teal)">
          <span class="a-kpi-icon">${icon('users')}</span>
          <div>
            <b>${num(s.users || 0)}</b>
            <small>کاربران عادی</small>
            <span class="a-kpi-sub">${icon('check')} ${num(s.activeUsers || 0)} فعال · ${icon('clock')} ${num(s.expiredUsers || 0)} منقضی</span>
          </div>
        </div>
        <div class="a-kpi" style="--tint:var(--amber)">
          <span class="a-kpi-icon">${icon('download')}</span>
          <div>
            <b>${num(s.downloads || 0)}</b>
            <small>دانلود کل</small>
            <span class="a-kpi-sub">${icon('trend')} میانگین ${num(total ? Math.round((s.downloads || 0) / total) : 0)} برای هر فایل</span>
          </div>
        </div>
        <div class="a-kpi" style="--tint:var(--danger)">
          <span class="a-kpi-icon">${icon('hard-drive')}</span>
          <div>
            <b>${formatSize(s.storage || 0)}</b>
            <small>حجم فایل‌ها</small>
            <span class="a-kpi-sub">${icon('ban')} ${num(s.banned || 0)} کاربر مسدود</span>
          </div>
        </div>
      </div>

      <div class="a-grid a-grid-2">
        <section class="a-card">
          <div class="a-card-head">
            <div>
              <h3>${icon('chart')} آپلودهای هفت روز گذشته</h3>
              <p>تعداد فایل‌های اضافه‌شده در هر روز</p>
            </div>
            <span class="badge">${icon('calendar')} ${num(last7Total)} فایل</span>
          </div>
          <div class="a-bars">
            ${data.last7
              .map((d, index) => {
                const isToday = index === data.last7.length - 1;
                const h = Math.max(6, Math.round((d.count / maxDay) * 100));
                return `<div class="a-bar-col ${isToday ? 'is-today' : ''}">
                  <span class="a-bar-value">${num(d.count)}</span>
                  <span class="a-bar-track"><i style="height:${h}%"></i></span>
                  <span class="a-bar-label">${esc(dayFmt.format(new Date(d.date)))}</span>
                </div>`;
              })
              .join('')}
          </div>
          <div class="a-chart-foot">
            <span>بیشترین آپلود روزانه: <b>${num(maxDay)} فایل</b></span>
            <span>میانگین روزانه: <b>${num(Math.round(last7Total / 7))} فایل</b></span>
          </div>
        </section>

        <section class="a-card">
          <div class="a-card-head">
            <div>
              <h3>${icon('layers')} ترکیب دسته‌های محتوا</h3>
              <p>سهم هر دسته از کل فایل‌های سایت</p>
            </div>
            <a class="a-card-link" href="#/types">مدیریت دسته‌ها ${icon('chevron-left')}</a>
          </div>
          <div class="a-donut-wrap">
            <div class="a-donut" style="background:${donutBg}">
              <div class="a-donut-center"><b>${num(typeTotal)}</b><small>کل فایل‌ها</small></div>
            </div>
            <div class="a-legend">
              ${
                data.byType.length
                  ? data.byType
                      .map(
                        (t) => `<div class="a-legend-row">
                          <span class="a-legend-dot" style="--dot:${esc(typeTint(t))}"></span>
                          <span>${esc(t.icon)} ${esc(t.title)}</span>
                          <b>${num(t.count)}</b>
                          <small>${num(typeTotal ? Math.round((t.count / typeTotal) * 100) : 0)}٪</small>
                        </div>`
                      )
                      .join('')
                  : '<p class="a-muted">هنوز دسته‌ای ثبت نشده است.</p>'
              }
            </div>
          </div>
        </section>
      </div>

      <div class="a-grid a-grid-2">
        <section class="a-card">
          <div class="a-card-head">
            <div>
              <h3>${icon('graduation')} توزیع فایل‌ها در پایه‌ها</h3>
              <p>مقایسه‌ی حجم محتوای هر پایه تحصیلی</p>
            </div>
            <a class="a-card-link" href="#/grades">مدیریت پایه‌ها ${icon('chevron-left')}</a>
          </div>
          <div class="a-dist">
            ${data.byGrade
              .map(
                (g) => `<div class="a-dist-row">
                  <div class="a-dist-label">
                    <i style="background:${esc(g.color1 || '#6d5efc')}22;color:${esc(g.color1 || '#6d5efc')}">${esc(g.short || g.title)}</i>
                    <span title="${esc(g.title)}">${esc(g.title)}</span>
                  </div>
                  <div class="a-dist-track"><i style="width:${Math.max(3, Math.round((g.count / gradeMax) * 100))}%;background:linear-gradient(90deg, ${esc(g.color1 || '#6d5efc')}, ${esc(g.color2 || '#a78bfa')})"></i></div>
                  <b>${num(g.count)}</b>
                </div>`
              )
              .join('') || '<p class="a-muted">پایه‌ای ثبت نشده است.</p>'}
          </div>
          <div class="a-chart-foot">
            <span>پایه‌ها: <b>${num(data.byGrade.length)}</b></span>
            <span>درس‌ها: <b>${num(data.bySubject.length)}</b></span>
          </div>
        </section>

        <section class="a-card">
          <div class="a-card-head">
            <div>
              <h3>${icon('trend')} پربازدیدترین فایل‌ها</h3>
              <p>بر اساس تعداد دانلود کاربران</p>
            </div>
            <a class="a-card-link" href="#/content">همه‌ی فایل‌ها ${icon('chevron-left')}</a>
          </div>
          <div class="a-table-wrap" style="border:0">
            <table class="a-table" style="min-width:0">
              <thead><tr><th>فایل</th><th>دسته</th><th>دانلود</th></tr></thead>
              <tbody>
                ${
                  data.topItems.length
                    ? data.topItems
                        .map(
                          (item, index) => `<tr>
                            <td>
                              <div class="cell-title" style="min-width:0">
                                <span class="a-file-ico" style="color:var(--brand);background:var(--brand-50);border-color:var(--line)">${faDigits(index + 1)}</span>
                                <div style="min-width:0"><b title="${esc(item.title)}">${esc(item.title)}</b><small>${esc(item.subject.title)}</small></div>
                              </div>
                            </td>
                            <td><span class="badge">${esc(item.grade.short || item.grade.title)}</span></td>
                            <td><b style="color:var(--ink)">${num(item.downloads)}</b></td>
                          </tr>`
                        )
                        .join('')
                    : '<tr><td colspan="3"><span class="a-muted">هنوز فایلی ثبت نشده است.</span></td></tr>'
                }
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div class="a-grid a-grid-2">
        <section class="a-card">
          <div class="a-card-head">
            <div>
              <h3>${icon('clock')} آخرین فایل‌های اضافه‌شده</h3>
              <p>تازه‌ترین محتوای منتشرشده در درس‌خانه</p>
            </div>
            <a class="a-card-link" href="#/content">مشاهده همه ${icon('chevron-left')}</a>
          </div>
          <div class="a-table-wrap">
            <table class="a-table" style="min-width:620px">
              <thead><tr><th>فایل</th><th>پایه</th><th>آپلودکننده</th><th>زمان</th><th></th></tr></thead>
              <tbody>
                ${
                  data.recentItems.length
                    ? data.recentItems
                        .map(
                          (item) => `<tr>
                            <td>${itemTitleCell(item)}</td>
                            <td><span class="badge">${esc(item.grade.title)}</span></td>
                            <td>${esc(item.uploader.name)}</td>
                            <td class="a-nowrap">${esc(timeAgo(item.createdAt))}</td>
                            <td>${contentActions(item)}</td>
                          </tr>`
                        )
                        .join('')
                    : '<tr><td colspan="5"><span class="a-muted">هنوز فایلی اضافه نشده است.</span></td></tr>'
                }
              </tbody>
            </table>
          </div>
        </section>

        <section class="a-card">
          <div class="a-card-head">
            <div>
              <h3>${icon('user-plus')} تازه‌ترین حساب‌ها</h3>
              <p>حساب‌هایی که اخیراً به درس‌خانه اضافه شده‌اند</p>
            </div>
            <a class="a-card-link" href="#/users">مدیریت کاربران ${icon('chevron-left')}</a>
          </div>
          <div class="a-table-wrap">
            <table class="a-table" style="min-width:0">
              <thead><tr><th>حساب</th><th>نقش</th><th>فایل</th><th>عضویت</th></tr></thead>
              <tbody>
                ${
                  data.recentUsers.length
                    ? data.recentUsers
                        .map(
                          (user) => `<tr>
                            <td>${userCell(user)}</td>
                            <td>${roleBadge(user)}</td>
                            <td>${num(user.itemCount)}</td>
                            <td class="a-nowrap">${esc(timeAgo(user.createdAt))}</td>
                          </tr>`
                        )
                        .join('')
                    : '<tr><td colspan="4"><span class="a-muted">هنوز حسابی اضافه نشده است.</span></td></tr>'
                }
              </tbody>
            </table>
          </div>
        </section>
      </div>`;
  }

  /* ==========================================================================
     Users
     ========================================================================== */
  function normText(value) {
    return String(value || '')
      .toLocaleLowerCase('fa')
      .replace(/[يى]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/\u200c/g, ' ')
      .trim();
  }

  function findUser(id) {
    return (state.users || []).find((u) => u.id === id) || null;
  }

  function userRowHtml(user) {
    const self = user.id === state.user.id;
    return `<tr data-user-id="${esc(user.id)}" data-search="${esc(normText(`${user.displayName} ${user.username}`))}">
      <td>
        ${userCell(user, self ? 'شما' : '')}
      </td>
      <td>${roleBadge(user)}${self ? ' <span class="badge admin">حساب شما</span>' : ''}</td>
      <td>${statusBadge(user)}</td>
      <td>${expiryCell(user)}</td>
      <td><b style="color:var(--ink)">${num(user.itemCount)}</b></td>
      <td class="a-nowrap">${esc(formatDate(user.createdAt))}</td>
      <td class="a-nowrap">${user.lastLoginAt ? esc(timeAgo(user.lastLoginAt)) : '<span class="a-muted">هرگز</span>'}</td>
      <td>
        <div class="a-actions">
          ${user.role === 'admin' ? '' : `<button type="button" class="a-icon-btn" data-user-action="renew" data-id="${esc(user.id)}" title="تمدید اشتراک" aria-label="تمدید اشتراک">${icon('clock')}</button>`}
          <button type="button" class="a-icon-btn" data-user-action="reveal" data-id="${esc(user.id)}" title="مشاهده‌ی رمز عبور" aria-label="مشاهده‌ی رمز عبور">${icon('eye')}</button>
          <button type="button" class="a-icon-btn" data-user-action="reset" data-id="${esc(user.id)}" title="تغییر رمز عبور" aria-label="تغییر رمز عبور">${icon('key')}</button>
          <button type="button" class="a-icon-btn ${user.banned ? 'success' : 'danger'}" data-user-action="ban" data-id="${esc(user.id)}" title="${user.banned ? 'رفع مسدودی' : 'مسدود کردن'}" aria-label="تغییر وضعیت مسدودی" ${self ? 'disabled' : ''}>${icon(user.banned ? 'check' : 'ban')}</button>
          <button type="button" class="a-icon-btn danger" data-user-action="delete" data-id="${esc(user.id)}" title="حذف حساب" aria-label="حذف حساب" ${self ? 'disabled' : ''}>${icon('trash')}</button>
        </div>
      </td>
    </tr>`;
  }

  function usersTableHtml(users) {
    return `<div class="a-table-wrap">
      <table class="a-table" id="users-table">
        <thead>
          <tr>
            <th>حساب</th>
            <th>نقش</th>
            <th>وضعیت</th>
            <th>اشتراک</th>
            <th>فایل‌ها</th>
            <th>عضویت</th>
            <th>آخرین ورود</th>
            <th style="text-align:end">عملیات</th>
          </tr>
        </thead>
        <tbody id="users-table-body">
          ${
            users.length
              ? users.map(userRowHtml).join('')
              : '<tr><td colspan="8"><span class="a-muted">حسابی با این مشخصات پیدا نشد.</span></td></tr>'
          }
        </tbody>
      </table>
    </div>`;
  }

  async function renderUsers(view, seq) {
    const data = await api('/admin/users');
    if (seq !== state.routeSeq) return;
    state.users = data.users;
    const uploads = data.users.reduce((sum, u) => sum + (u.itemCount || 0), 0);
    const filtered = filterUsers(state.usersQuery);

    view.innerHTML = `
      ${pageHead({
        eyebrow: `${icon('users')} مدیریت اعضا`,
        title: 'کاربران و دسترسی‌ها',
        desc: 'کاربر عادی با مدت اشتراک بساز، اشتراک‌ها را تمدید کن، رمز عبور را بازیابی کن یا حساب مشکوک را مسدود کن.',
        actions: `<button class="btn btn-primary" data-action="add-user">${icon('user-plus')} افزودن کاربر</button>
          <button class="btn btn-soft" data-action="add-admin">${icon('shield')} افزودن مدیر</button>
          <button class="btn btn-soft" data-action="refresh-users">${icon('refresh')} به‌روزرسانی</button>`,
      })}

      <div class="a-summary">
        <span class="a-summary-chip">${icon('users')} کل حساب‌ها <b>${num(data.total)}</b></span>
        <span class="a-summary-chip">${icon('user')} کاربران <b>${num(data.usersCount || 0)}</b></span>
        <span class="a-summary-chip">${icon('check')} فعال <b>${num(data.active || 0)}</b></span>
        <span class="a-summary-chip">${icon('clock')} منقضی <b>${num(data.expired || 0)}</b></span>
        <span class="a-summary-chip">${icon('shield')} مدیران <b>${num(data.admins)}</b></span>
        <span class="a-summary-chip">${icon('ban')} مسدودها <b>${num(data.banned)}</b></span>
        <span class="a-summary-chip">${icon('file-text')} فایل‌های آپلودی <b>${num(uploads)}</b></span>
      </div>

      <div class="a-toolbar">
        <div class="input-wrap">
          ${icon('search', 'input-icon')}
          <input class="input has-icon" id="users-search" type="search" placeholder="جستجو با نام یا نام کاربری…" value="${esc(state.usersQuery)}" autocomplete="off">
        </div>
        <button type="button" class="btn btn-ghost" data-action="clear-users-search">${icon('close')} پاک کردن</button>
        <span class="a-toolbar-count" id="users-count">${num(filtered.length)} حساب نمایش داده می‌شود</span>
      </div>

      <div id="users-table-wrap">${usersTableHtml(filtered)}</div>`;
  }

  function filterUsers(query) {
    const q = normText(query);
    const list = state.users || [];
    if (!q) return list;
    return list.filter((u) => normText(`${u.displayName} ${u.username}`).includes(q));
  }

  function applyUsersFilter(query) {
    state.usersQuery = query;
    const filtered = filterUsers(query);
    const wrap = document.getElementById('users-table-wrap');
    const count = document.getElementById('users-count');
    if (wrap) wrap.innerHTML = usersTableHtml(filtered);
    if (count) count.textContent = `${num(filtered.length)} حساب نمایش داده می‌شود`;
  }

  async function reloadUsers() {
    const data = await api('/admin/users');
    state.users = data.users;
    applyUsersFilter(state.usersQuery);
    return data;
  }

  function copyText(text) {
    const value = String(text ?? '');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value).catch(() => fallbackCopy(value));
    }
    return Promise.resolve(fallbackCopy(value));
  }

  function fallbackCopy(value) {
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    } catch {
      /* ignore */
    }
  }

  function revealPassword(user) {
    if (!user) return;
    const password = user.password || '—';
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon('key')}</div>
        <div>
          <div class="modal-title">رمز عبور ${esc(user.displayName)}</div>
          <div class="modal-sub">این رمز به‌صورت رمزنگاری‌شده در سرور نگهداری می‌شود.</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <div class="modal-body">
        <div class="a-password-box">
          <code id="reveal-password-value" data-password="${esc(password)}">••••••••••</code>
          <button type="button" class="a-icon-btn" data-action="toggle-reveal" title="نمایش رمز" aria-label="نمایش رمز">${icon('eye')}</button>
          <button type="button" class="a-icon-btn" data-action="copy-password" data-password="${esc(password)}" title="کپی رمز" aria-label="کپی رمز">${icon('copy')}</button>
        </div>
        <div class="a-reveal-meta">
          <div><span>نام کاربری</span><b dir="ltr">@${esc(user.username)}</b></div>
          <div><span>نقش</span><b>${user.role === 'admin' ? 'مدیر' : 'کاربر عادی'}</b></div>
          <div><span>تعداد فایل</span><b>${num(user.itemCount)}</b></div>
          <div><span>تاریخ عضویت</span><b>${esc(formatDate(user.createdAt))}</b></div>
          <div><span>آخرین ورود</span><b>${user.lastLoginAt ? esc(timeAgo(user.lastLoginAt)) : 'هرگز'}</b></div>
          <div><span>وضعیت</span><b>${user.banned ? 'مسدود' : user.status === 'expired' ? 'اشتراک تمام‌شده' : 'فعال'}</b></div>
          <div><span>پایان اشتراک</span><b>${user.role === 'admin' ? 'بدون محدودیت' : user.expiresAt ? esc(formatDate(user.expiresAt)) : 'تعیین نشده'}</b></div>
        </div>
        <div class="a-modal-note mt-2">${icon('alert')}<span>رمزهای عبور فقط برای پشتیبانی و بازیابی استفاده شوند. دسترسی به این اطلاعات را با کسی به اشتراک نگذار.</span></div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn-ghost" data-action="close-modal">بستن</button>
        <button type="button" class="btn btn-primary" data-action="reset-from-reveal" data-id="${esc(user.id)}">${icon('key')} تغییر رمز عبور</button>
      </div>`,
      { size: 'modal-md' }
    );

    const code = modal.el.querySelector('#reveal-password-value');
    const toggle = modal.el.querySelector('[data-action="toggle-reveal"]');
    let shown = false;
    toggle.addEventListener('click', () => {
      shown = !shown;
      code.textContent = shown ? password : '••••••••••';
      toggle.innerHTML = icon(shown ? 'eye-off' : 'eye');
      toggle.title = shown ? 'پنهان کردن رمز' : 'نمایش رمز';
    });
    modal.el.querySelector('[data-action="copy-password"]').addEventListener('click', async () => {
      await copyText(password);
      toast('رمز عبور کپی شد.');
    });
    modal.el.querySelector('[data-action="reset-from-reveal"]').addEventListener('click', () => {
      modal.close();
      resetPassword(user);
    });
  }

  function randomPassword(length = 10) {
    const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
    const bytes = new Uint8Array(length);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (let i = 0; i < length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    return Array.from(bytes, (b) => chars[b % chars.length]).join('');
  }

  function resetPassword(user) {
    if (!user) return;
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon('key')}</div>
        <div>
          <div class="modal-title">تغییر رمز عبور</div>
          <div class="modal-sub">${esc(user.displayName)} · @${esc(user.username)}</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <form id="reset-password-form" data-id="${esc(user.id)}" novalidate>
        <div class="modal-body">
          <div class="field">
            <label for="reset-password">رمز عبور جدید</label>
            <div class="input-wrap">
              ${icon('lock', 'input-icon')}
              <input class="input has-icon has-action" id="reset-password" type="text" minlength="6" maxlength="100" autocomplete="new-password" placeholder="حداقل ۶ نویسه" required autofocus>
              <button type="button" class="input-action" data-action="generate-password" title="ساخت رمز تصادفی" aria-label="ساخت رمز تصادفی">${icon('sparkles')}</button>
            </div>
            <span class="field-hint">پس از تغییر رمز، همه‌ی نشست‌های فعال این کاربر بسته می‌شوند.</span>
          </div>
          <div id="reset-password-error"></div>
          ${user.id === state.user.id ? `<div class="a-modal-note">${icon('alert')}<span>شما در حال تغییر رمز حساب خودتان هستید و پس از ذخیره از پنل خارج می‌شوید.</span></div>` : ''}
        </div>
        <div class="modal-foot">
          <button type="submit" class="btn btn-primary">${icon('save')} ذخیره‌ی رمز جدید</button>
          <button type="button" class="btn btn-ghost" data-action="close-modal">انصراف</button>
        </div>
      </form>`,
      { size: 'modal-sm' }
    );
    modal.el.querySelector('[data-action="generate-password"]').addEventListener('click', () => {
      const input = modal.el.querySelector('#reset-password');
      input.value = randomPassword(12);
      input.focus();
    });
    modal.el.querySelector('#reset-password-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const input = form.querySelector('#reset-password');
      const errorBox = form.querySelector('#reset-password-error');
      const password = String(input.value || '');
      if (password.length < 6) {
        showFormMessage(errorBox, 'رمز عبور باید حداقل ۶ نویسه باشد.');
        return;
      }
      const btn = form.querySelector('[type="submit"]');
      setButtonLoading(btn, true, 'در حال ذخیره…');
      try {
        await api(`/admin/users/${encodeURIComponent(user.id)}/password`, { method: 'POST', body: { password } });
        modal.close();
        if (user.id === state.user.id) {
          toast('رمز عبور تغییر کرد. دوباره وارد شوید.', 'info');
          await renderLogin();
          return;
        }
        toast('رمز عبور کاربر با موفقیت تغییر کرد.');
        await reloadUsers();
        const updated = findUser(user.id);
        if (updated) revealPassword(updated);
      } catch (err) {
        showFormMessage(errorBox, err.message || 'تغییر رمز عبور انجام نشد.');
        setButtonLoading(btn, false);
      }
    });
  }

  async function toggleBan(user) {
    if (!user) return;
    const banning = !user.banned;
    const ok = await confirmDialog({
      title: banning ? 'مسدود کردن کاربر' : 'رفع مسدودی کاربر',
      message: banning
        ? `آیا از مسدود کردن <b>${esc(user.displayName)}</b> مطمئنی؟ همه‌ی نشست‌های فعال او بسته می‌شود و دیگر نمی‌تواند وارد شود.`
        : `آیا مسدودی <b>${esc(user.displayName)}</b> را برمی‌داری؟ او دوباره می‌تواند وارد درس‌خانه شود.`,
      confirmText: banning ? 'بله، مسدود کن' : 'رفع مسدودی',
      danger: banning,
    });
    if (!ok) return;
    try {
      const data = await api(`/admin/users/${encodeURIComponent(user.id)}`, { method: 'PATCH', body: { banned: banning } });
      Object.assign(user, data.user);
      toast(banning ? 'کاربر مسدود شد.' : 'مسدودی کاربر برداشته شد.');
      await route();
    } catch (err) {
      toast(err.message || 'تغییر وضعیت کاربر انجام نشد.', 'error');
    }
  }

  function createAccount(role = 'user') {
    const isUser = role === 'user';
    const suggested = randomPassword(12);
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon(isUser ? 'users' : 'shield')}</div>
        <div>
          <div class="modal-title">${isUser ? 'افزودن کاربر جدید' : 'افزودن مدیر جدید'}</div>
          <div class="modal-sub">${isUser ? 'حساب کاربری با مدت اشتراک مشخص ساخته می‌شود.' : 'حساب جدید با دسترسی کامل مدیریتی ساخته می‌شود.'}</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <form id="create-account-form" data-role="${esc(role)}" novalidate>
        <div class="modal-body">
          <div class="field">
            <label for="new-account-name">نام و نام خانوادگی</label>
            <div class="input-wrap">
              ${icon('user', 'input-icon')}
              <input class="input has-icon" id="new-account-name" type="text" minlength="2" maxlength="40" autocomplete="name" placeholder="${isUser ? 'مثلاً دانش‌آموز پایه هشتم' : 'مثلاً مدیر درس‌خانه'}" required autofocus>
            </div>
          </div>
          <div class="field">
            <label for="new-account-username">نام کاربری</label>
            <div class="input-wrap">
              ${icon('user', 'input-icon')}
              <input class="input has-icon" id="new-account-username" type="text" minlength="3" maxlength="32" autocomplete="username" placeholder="حروف انگلیسی یا فارسی، عدد، نقطه، خط تیره" required dir="ltr">
            </div>
          </div>
          <div class="field">
            <label for="new-account-password">رمز عبور</label>
            <div class="input-wrap">
              ${icon('lock', 'input-icon')}
              <input class="input has-icon has-action" id="new-account-password" type="text" minlength="6" maxlength="100" autocomplete="new-password" value="${esc(suggested)}" required>
              <button type="button" class="input-action" data-action="generate-password" title="ساخت رمز تصادفی" aria-label="ساخت رمز تصادفی">${icon('sparkles')}</button>
            </div>
            <span class="field-hint">رمز پیشنهادی به‌صورت خودکار ساخته شده است؛ می‌توانی آن را تغییر بدهی.</span>
          </div>
          ${
            isUser
              ? `<div class="field">
                  <label for="new-account-days">مدت اشتراک (روز)</label>
                  <div class="input-wrap">
                    ${icon('clock', 'input-icon')}
                    <input class="input has-icon" id="new-account-days" type="number" min="1" max="3650" step="1" value="30" required>
                  </div>
                  <div class="a-days-presets" id="new-account-presets">
                    ${[7, 30, 90, 180, 365].map((d) => `<button type="button" class="a-day-chip" data-days="${d}">${num(d)} روز</button>`).join('')}
                  </div>
                  <span class="field-hint" id="new-account-expiry">اشتراک از امروز آغاز و در ${esc(formatDate(Date.now() + 30 * 86400000))} به پایان می‌رسد.</span>
                </div>`
              : `<div class="a-modal-note">${icon('info')}<span>حساب‌های مدیریتی محدودیت زمانی ندارند و همیشه فعال می‌مانند.</span></div>`
          }
          <div id="create-account-error"></div>
        </div>
        <div class="modal-foot">
          <button type="submit" class="btn btn-primary">${icon('check')} ${isUser ? 'ساخت حساب کاربر' : 'ساخت حساب مدیر'}</button>
          <button type="button" class="btn btn-ghost" data-action="close-modal">انصراف</button>
        </div>
      </form>`,
      { size: 'modal-sm' }
    );

    const daysInput = modal.el.querySelector('#new-account-days');
    const expiryHint = modal.el.querySelector('#new-account-expiry');
    function updateExpiry() {
      if (!daysInput || !expiryHint) return;
      const days = Math.max(1, Math.min(3650, Number(daysInput.value) || 0));
      expiryHint.textContent = `اشتراک از امروز آغاز و در ${formatDate(Date.now() + days * 86400000)} به پایان می‌رسد.`;
    }
    if (daysInput) {
      daysInput.addEventListener('input', updateExpiry);
      modal.el.querySelectorAll('[data-days]').forEach((chip) => {
        chip.addEventListener('click', () => {
          daysInput.value = chip.dataset.days;
          updateExpiry();
        });
      });
    }

    modal.el.querySelector('[data-action="generate-password"]').addEventListener('click', () => {
      const input = modal.el.querySelector('#new-account-password');
      input.value = randomPassword(12);
      input.focus();
    });

    modal.el.querySelector('#create-account-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const errorBox = form.querySelector('#create-account-error');
      const displayName = String(form.querySelector('#new-account-name').value || '').trim();
      const username = String(form.querySelector('#new-account-username').value || '').trim();
      const password = String(form.querySelector('#new-account-password').value || '');
      const days = isUser ? Number(form.querySelector('#new-account-days').value) : null;
      if (displayName.length < 2) {
        showFormMessage(errorBox, 'نام و نام خانوادگی باید حداقل ۲ نویسه باشد.');
        return;
      }
      if (username.length < 3) {
        showFormMessage(errorBox, 'نام کاربری باید حداقل ۳ نویسه باشد.');
        return;
      }
      if (password.length < 6) {
        showFormMessage(errorBox, 'رمز عبور باید حداقل ۶ نویسه باشد.');
        return;
      }
      if (isUser && (!Number.isInteger(days) || days < 1 || days > 3650)) {
        showFormMessage(errorBox, 'مدت اشتراک باید عددی بین ۱ تا ۳۶۵۰ روز باشد.');
        return;
      }
      const btn = form.querySelector('[type="submit"]');
      setButtonLoading(btn, true, 'در حال ساخت…');
      try {
        const body = { username, displayName, password, role };
        if (isUser) body.days = days;
        const data = await api('/admin/users', { method: 'POST', body });
        modal.close();
        toast(isUser ? 'حساب کاربری جدید ساخته شد.' : 'حساب مدیر جدید ساخته شد.');
        state.usersQuery = '';
        await route();
        const created = data.user;
        if (created) revealPassword(created);
      } catch (err) {
        showFormMessage(errorBox, err.message || 'ساخت حساب انجام نشد.');
        setButtonLoading(btn, false);
      }
    });
  }

  function renewSubscription(user) {
    if (!user || user.role === 'admin') return;
    const base = Math.max(Date.now(), Number(user.expiresAt) || 0);
    const suggested = Number(user.subscriptionDays) || 30;
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon('clock')}</div>
        <div>
          <div class="modal-title">تمدید اشتراک</div>
          <div class="modal-sub">${esc(user.displayName)} · @${esc(user.username)}</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <form id="renew-subscription-form" data-id="${esc(user.id)}" novalidate>
        <div class="modal-body">
          <div class="a-reveal-meta">
            <div><span>وضعیت فعلی</span><b>${user.status === 'expired' ? 'اشتراک تمام‌شده' : 'فعال'}</b></div>
            <div><span>پایان فعلی</span><b>${user.expiresAt ? esc(formatDate(user.expiresAt)) : 'تعیین نشده'}</b></div>
          </div>
          <div class="field mt-2">
            <label for="renew-days">مدت تمدید (روز)</label>
            <div class="input-wrap">
              ${icon('clock', 'input-icon')}
              <input class="input has-icon" id="renew-days" type="number" min="1" max="3650" step="1" value="${esc(suggested)}" required autofocus>
            </div>
            <div class="a-days-presets">
              ${[7, 30, 90, 180, 365].map((d) => `<button type="button" class="a-day-chip" data-days="${d}">${num(d)} روز</button>`).join('')}
            </div>
            <span class="field-hint" id="renew-expiry-hint">اشتراک تا ${esc(formatDate(base + suggested * 86400000))} تمدید می‌شود.</span>
          </div>
          <div class="a-modal-note">${icon('info')}<span>تمدید از تاریخ پایان فعلی محاسبه می‌شود؛ اگر اشتراک منقضی شده باشد، از امروز شروع می‌شود.</span></div>
          <div id="renew-subscription-error"></div>
        </div>
        <div class="modal-foot">
          <button type="submit" class="btn btn-primary">${icon('check')} تمدید اشتراک</button>
          <button type="button" class="btn btn-ghost" data-action="close-modal">انصراف</button>
        </div>
      </form>`,
      { size: 'modal-sm' }
    );

    const daysInput = modal.el.querySelector('#renew-days');
    const hint = modal.el.querySelector('#renew-expiry-hint');
    function updateHint() {
      const days = Math.max(1, Math.min(3650, Number(daysInput.value) || 0));
      hint.textContent = `اشتراک تا ${formatDate(base + days * 86400000)} تمدید می‌شود.`;
    }
    daysInput.addEventListener('input', updateHint);
    modal.el.querySelectorAll('[data-days]').forEach((chip) => {
      chip.addEventListener('click', () => {
        daysInput.value = chip.dataset.days;
        updateHint();
      });
    });

    modal.el.querySelector('#renew-subscription-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const errorBox = form.querySelector('#renew-subscription-error');
      const days = Number(daysInput.value);
      if (!Number.isInteger(days) || days < 1 || days > 3650) {
        showFormMessage(errorBox, 'مدت تمدید باید عددی بین ۱ تا ۳۶۵۰ روز باشد.');
        return;
      }
      const btn = form.querySelector('[type="submit"]');
      setButtonLoading(btn, true, 'در حال تمدید…');
      try {
        await api(`/admin/users/${encodeURIComponent(user.id)}/subscription`, { method: 'POST', body: { days } });
        modal.close();
        toast('اشتراک کاربر با موفقیت تمدید شد.');
        await reloadUsers();
      } catch (err) {
        showFormMessage(errorBox, err.message || 'تمدید اشتراک انجام نشد.');
        setButtonLoading(btn, false);
      }
    });
  }

  async function deleteUser(user) {
    if (!user) return;
    const ok = await confirmDialog({
      title: 'حذف کاربر',
      message: `حساب <b>${esc(user.displayName)}</b> برای همیشه حذف می‌شود. فایل‌های او در سایت باقی می‌مانند اما بدون نام آپلودکننده نمایش داده می‌شوند. این کار قابل بازگشت نیست.`,
      confirmText: 'بله، حذف کن',
    });
    if (!ok) return;
    try {
      await api(`/admin/users/${encodeURIComponent(user.id)}`, { method: 'DELETE' });
      toast('کاربر حذف شد.');
      await route();
    } catch (err) {
      toast(err.message || 'حذف کاربر انجام نشد.', 'error');
    }
  }

  /* ==========================================================================
     Content
     ========================================================================== */
  function subjectOptionsFor(gradeId, selected = '') {
    const subjects = (state.catalog && state.catalog.subjects) || [];
    const list = gradeId ? subjects.filter((s) => Array.isArray(s.gradeIds) && s.gradeIds.includes(gradeId)) : subjects;
    return list
      .map((s) => `<option value="${esc(s.id)}" ${s.id === selected ? 'selected' : ''}>${esc(s.icon)} ${esc(s.title)}</option>`)
      .join('');
  }

  function contentQueryString(page = state.contentPage) {
    const q = state.contentQuery;
    const params = new URLSearchParams();
    if (q.q) params.set('q', q.q);
    if (q.gradeId) params.set('gradeId', q.gradeId);
    if (q.subjectId) params.set('subjectId', q.subjectId);
    if (q.typeId) params.set('typeId', q.typeId);
    if (q.sort) params.set('sort', q.sort);
    params.set('page', String(page));
    params.set('pageSize', '20');
    return params.toString();
  }

  async function renderContent(view, seq) {
    if (!state.catalog) await refreshCatalog();
    const c = state.catalog;
    const q = state.contentQuery;
    const data = await api(`/admin/items?${contentQueryString()}`);
    if (seq !== state.routeSeq) return;
    state.content = data;
    state.contentPage = data.page;
    const items = data.items || [];

    const sortOptions = [
      ['newest', 'جدیدترین'],
      ['oldest', 'قدیمی‌ترین'],
      ['downloads', 'پربازدیدترین'],
      ['title', 'عنوان (الفبا)'],
    ];

    view.innerHTML = `
      ${pageHead({
        eyebrow: `${icon('file-text')} مدیریت محتوا`,
        title: 'فایل‌های درس‌خانه',
        desc: 'همه‌ی جزوه‌ها و نمونه‌سوال‌ها را جستجو، فیلتر و ویرایش کن. فایل‌های نامناسب را حذف کن تا کیفیت سایت حفظ شود.',
        actions: `<button type="button" class="btn btn-primary" data-action="add-item">${icon('upload')} آپلود فایل</button>
          <a class="btn btn-soft" href="/" target="_blank" rel="noopener">${icon('external')} مشاهده‌ی سایت</a>`,
      })}

      <div class="a-summary">
        <span class="a-summary-chip">${icon('file-text')} نتیجه‌ی جستجو <b>${num(data.total)}</b></span>
        <span class="a-summary-chip">${icon('download')} دانلود کل <b>${num((c.stats && c.stats.downloads) || 0)}</b></span>
        <span class="a-summary-chip">${icon('hard-drive')} حجم کل <b>${formatSize((c.stats && c.stats.storage) || 0)}</b></span>
        <span class="a-summary-chip">${icon('layers')} دسته‌ها <b>${num(c.types.length)}</b></span>
      </div>

      <form class="a-toolbar" id="content-filter-form">
        <div class="input-wrap">
          ${icon('search', 'input-icon')}
          <input class="input has-icon" id="content-search" type="search" placeholder="جستجو در عنوان، توضیح، دبیر…" value="${esc(q.q)}" autocomplete="off">
        </div>
        <div class="select-wrap">
          <select class="select" id="content-grade" aria-label="فیلتر پایه">
            <option value="">همه‌ی پایه‌ها</option>
            ${c.grades.map((g) => `<option value="${esc(g.id)}" ${g.id === q.gradeId ? 'selected' : ''}>${esc(g.title)}</option>`).join('')}
          </select>
          ${icon('chevron-down')}
        </div>
        <div class="select-wrap">
          <select class="select" id="content-subject" aria-label="فیلتر درس">
            <option value="">همه‌ی درس‌ها</option>
            ${subjectOptionsFor(q.gradeId, q.subjectId)}
          </select>
          ${icon('chevron-down')}
        </div>
        <div class="select-wrap">
          <select class="select" id="content-type" aria-label="فیلتر دسته">
            <option value="">همه‌ی دسته‌ها</option>
            ${c.types.map((t) => `<option value="${esc(t.id)}" ${t.id === q.typeId ? 'selected' : ''}>${esc(t.icon)} ${esc(t.title)}</option>`).join('')}
          </select>
          ${icon('chevron-down')}
        </div>
        <div class="select-wrap">
          <select class="select" id="content-sort" aria-label="ترتیب نمایش">
            ${sortOptions.map(([value, label]) => `<option value="${value}" ${value === q.sort ? 'selected' : ''}>${esc(label)}</option>`).join('')}
          </select>
          ${icon('chevron-down')}
        </div>
        <button class="btn btn-primary" type="submit">${icon('filter')} اعمال فیلتر</button>
        <button class="btn btn-ghost" type="button" data-action="clear-content-filter">${icon('close')} پاک کردن</button>
        <span class="a-toolbar-count">${num(data.total)} فایل · صفحه‌ی ${num(data.page)} از ${num(data.pages)}</span>
      </form>

      ${
        items.length
          ? `<div class="a-table-wrap">
              <table class="a-table">
                <thead>
                  <tr>
                    <th>فایل</th>
                    <th>پایه</th>
                    <th>درس</th>
                    <th>دسته</th>
                    <th>آپلودکننده</th>
                    <th>دانلود</th>
                    <th>زمان ثبت</th>
                    <th style="text-align:end">عملیات</th>
                  </tr>
                </thead>
                <tbody>${items.map((item) => itemTableRow(item)).join('')}</tbody>
              </table>
            </div>
            <div class="a-pagination">
              <button type="button" class="btn btn-ghost" data-content-page="${data.page - 1}" ${data.page <= 1 ? 'disabled' : ''}>${icon('chevron-right')} صفحه‌ی قبل</button>
              <span>نمایش ${num((data.page - 1) * data.pageSize + 1)} تا ${num(Math.min(data.page * data.pageSize, data.total))} از ${num(data.total)} فایل</span>
              <button type="button" class="btn btn-ghost" data-content-page="${data.page + 1}" ${data.page >= data.pages ? 'disabled' : ''}>صفحه‌ی بعد ${icon('chevron-left')}</button>
            </div>`
          : emptyState({
              iconName: 'search',
              title: 'فایلی پیدا نشد',
              text: 'با فیلترهای فعلی هیچ فایلی مطابقت ندارد. فیلترها را پاک کن یا عبارت دیگری جستجو کن.',
              action: `<button class="btn btn-primary" data-action="clear-content-filter">${icon('refresh')} نمایش همه‌ی فایل‌ها</button>`,
            })
      }`;
  }

  async function applyContentFilter() {
    const form = document.getElementById('content-filter-form');
    if (!form) return;
    state.contentQuery = {
      q: String(form.querySelector('#content-search').value || '').trim(),
      gradeId: String(form.querySelector('#content-grade').value || ''),
      subjectId: String(form.querySelector('#content-subject').value || ''),
      typeId: String(form.querySelector('#content-type').value || ''),
      sort: String(form.querySelector('#content-sort').value || 'newest'),
    };
    state.contentPage = 1;
    await route();
  }

  async function clearContentFilter() {
    state.contentQuery = { q: '', gradeId: '', subjectId: '', typeId: '', sort: 'newest' };
    state.contentPage = 1;
    await route();
  }

  async function goContentPage(page) {
    const max = (state.content && state.content.pages) || 1;
    state.contentPage = Math.min(Math.max(Number(page) || 1, 1), max);
    await route();
  }

  async function openContentPreview(id) {
    let item;
    try {
      const data = await api(`/items/${encodeURIComponent(id)}`);
      item = data.item;
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        await renderLogin('نشست مدیریتی معتبر نیست. دوباره وارد شوید.');
        return;
      }
      toast(err.message || 'فایل پیدا نشد.', 'error');
      return;
    }
    const meta = [
      `<span class="badge brand">${esc(item.grade.title)}</span>`,
      `<span class="badge">${esc(item.subject.icon)} ${esc(item.subject.title)}</span>`,
      `<span class="badge">${esc(item.type.icon)} ${esc(item.type.title)}</span>`,
      item.teacher ? `<span class="badge">${icon('user')} ${esc(item.teacher)}</span>` : '',
      item.year ? `<span class="badge">${icon('clock')} ${esc(item.year)}</span>` : '',
      `<span class="badge">${icon('download')} ${num(item.downloads)} دانلود</span>`,
      `<span class="badge">${formatSize(item.size)}</span>`,
    ]
      .filter(Boolean)
      .join('');

    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${esc(item.type.icon)}</div>
        <div>
          <div class="modal-title">${esc(item.title)}</div>
          <div class="modal-sub">${esc(item.uploader.name)} · ${esc(formatDate(item.createdAt))} · ${esc(item.fileName)}</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <div class="modal-body">
        <div class="preview-meta">${meta}</div>
        ${item.description ? `<p class="modal-text mb-0">${esc(item.description)}</p>` : ''}
        <iframe class="pdf-frame mt-2" src="/api/items/${encodeURIComponent(item.id)}/file#view=FitH" title="${esc(item.title)}"></iframe>
        <p class="preview-note">اگر پیش‌نمایش نمایش داده نشد، از دکمه‌ی «باز کردن در تب جدید» یا دانلود استفاده کن.</p>
      </div>
      <div class="modal-foot">
        <a class="btn btn-primary" href="/api/items/${encodeURIComponent(item.id)}/file?download=1" download>${icon('download')} دانلود فایل</a>
        <a class="btn btn-ghost" href="/api/items/${encodeURIComponent(item.id)}/file" target="_blank" rel="noopener">${icon('external')} باز کردن در تب جدید</a>
        <span class="spacer"></span>
        <button type="button" class="btn btn-ghost" data-content-action="edit" data-id="${esc(item.id)}">${icon('edit')} ویرایش</button>
        <button type="button" class="btn btn-ghost" data-content-action="delete" data-id="${esc(item.id)}">${icon('trash')} حذف</button>
      </div>`,
      { size: 'modal-xl' }
    );
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('خواندن فایل ناموفق بود. دوباره تلاش کن.'));
      reader.readAsDataURL(file);
    });
  }

  async function openContentCreate() {
    if (!state.catalog) await refreshCatalog();
    const c = state.catalog || { grades: [], subjects: [], types: [] };
    if (!c.grades.length || !c.types.length) {
      toast('ابتدا پایه و دسته‌ی محتوا را در بخش دسته‌بندی‌ها بساز.', 'error');
      return;
    }

    const firstGrade = c.grades[0];
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon('upload')}</div>
        <div>
          <div class="modal-title">آپلود فایل جدید</div>
          <div class="modal-sub">فقط فایل PDF تا ۲۰ مگابایت</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <form id="create-item-form" novalidate>
        <div class="modal-body">
          <div class="a-form-grid">
            <div class="field span-2">
              <label for="new-title">عنوان فایل</label>
              <input class="input" id="new-title" maxlength="120" placeholder="مثلاً جزوه‌ی فصل اول ریاضی" required>
            </div>
            <div class="field">
              <label for="new-grade">پایه تحصیلی</label>
              <div class="select-wrap">
                <select class="select" id="new-grade">
                  ${c.grades.map((g) => `<option value="${esc(g.id)}" ${g.id === firstGrade.id ? 'selected' : ''}>${esc(g.title)}</option>`).join('')}
                </select>
                ${icon('chevron-down')}
              </div>
            </div>
            <div class="field">
              <label for="new-subject">درس</label>
              <div class="select-wrap">
                <select class="select" id="new-subject">
                  ${subjectOptionsFor(firstGrade.id)}
                </select>
                ${icon('chevron-down')}
              </div>
            </div>
            <div class="field">
              <label for="new-type">دسته‌ی محتوا</label>
              <div class="select-wrap">
                <select class="select" id="new-type">
                  ${c.types.map((t) => `<option value="${esc(t.id)}">${esc(t.icon)} ${esc(t.title)}</option>`).join('')}
                </select>
                ${icon('chevron-down')}
              </div>
            </div>
            <div class="field">
              <label for="new-teacher">نام دبیر</label>
              <input class="input" id="new-teacher" maxlength="60" placeholder="اختیاری">
            </div>
            <div class="field">
              <label for="new-year">سال تحصیلی</label>
              <input class="input" id="new-year" maxlength="24" placeholder="مثلاً ۱۴۰۴–۱۴۰۵">
            </div>
            <div class="field">
              <label for="new-file">فایل PDF</label>
              <input class="input" id="new-file" type="file" accept="application/pdf,.pdf" required>
              <span class="field-hint">فقط PDF با امضای معتبر و حداکثر ۲۰ مگابایت</span>
            </div>
            <div class="field span-2">
              <label for="new-description">توضیحات</label>
              <textarea class="textarea" id="new-description" maxlength="1200" rows="4" placeholder="توضیح کوتاه درباره‌ی این فایل…"></textarea>
            </div>
          </div>
          <div id="create-item-error"></div>
        </div>
        <div class="modal-foot">
          <button type="submit" class="btn btn-primary">${icon('upload')} آپلود فایل</button>
          <button type="button" class="btn btn-ghost" data-action="close-modal">انصراف</button>
        </div>
      </form>`,
      { size: 'modal-lg' }
    );

    const form = modal.el.querySelector('#create-item-form');
    const gradeSelect = form.querySelector('#new-grade');
    const subjectSelect = form.querySelector('#new-subject');
    gradeSelect.addEventListener('change', () => {
      subjectSelect.innerHTML = subjectOptionsFor(gradeSelect.value);
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const errorBox = form.querySelector('#create-item-error');
      showFormMessage(errorBox, '');

      const title = String(form.querySelector('#new-title').value || '').trim();
      if (title.length < 3) {
        showFormMessage(errorBox, 'عنوان فایل باید حداقل ۳ نویسه باشد.');
        return;
      }
      if (!gradeSelect.value || !subjectSelect.value || !form.querySelector('#new-type').value) {
        showFormMessage(errorBox, 'پایه، درس و دسته‌ی محتوا را انتخاب کن.');
        return;
      }
      const file = form.querySelector('#new-file').files[0];
      if (!file) {
        showFormMessage(errorBox, 'یک فایل PDF انتخاب کن.');
        return;
      }
      if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') {
        showFormMessage(errorBox, 'فقط فایل‌های PDF مجاز هستند.');
        return;
      }
      if (file.size > 20 * 1024 * 1024) {
        showFormMessage(errorBox, 'حجم فایل نباید بیشتر از ۲۰ مگابایت باشد.');
        return;
      }

      const btn = form.querySelector('[type="submit"]');
      setButtonLoading(btn, true, 'در حال آپلود…');
      try {
        const fileData = await readFileAsDataUrl(file);
        await api('/items', {
          method: 'POST',
          body: {
            title,
            description: String(form.querySelector('#new-description').value || '').trim(),
            teacher: String(form.querySelector('#new-teacher').value || '').trim(),
            year: String(form.querySelector('#new-year').value || '').trim(),
            gradeId: gradeSelect.value,
            subjectId: subjectSelect.value,
            typeId: form.querySelector('#new-type').value,
            fileName: file.name,
            fileData,
          },
        });
        modal.close();
        state.contentQuery = { q: '', gradeId: '', subjectId: '', typeId: '', sort: 'newest' };
        state.contentPage = 1;
        toast('فایل با موفقیت آپلود شد.');
        await refreshCatalog();
        await route();
      } catch (err) {
        showFormMessage(errorBox, err.message || 'آپلود فایل انجام نشد.');
        setButtonLoading(btn, false);
      }
    });
  }

  async function openContentEdit(id) {
    let item;
    try {
      const data = await api(`/items/${encodeURIComponent(id)}`);
      item = data.item;
    } catch (err) {
      toast(err.message || 'اطلاعات فایل پیدا نشد.', 'error');
      return;
    }
    const c = state.catalog || { grades: [], subjects: [], types: [] };
    const subjects = c.subjects.filter((s) => s.gradeIds.includes(item.grade.id));

    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon('edit')}</div>
        <div>
          <div class="modal-title">ویرایش فایل</div>
          <div class="modal-sub">${esc(item.fileName)} · ${formatSize(item.size)}</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <form id="edit-item-form" data-id="${esc(item.id)}" novalidate>
        <div class="modal-body">
          <div class="a-form-grid">
            <div class="field span-2">
              <label for="edit-title">عنوان فایل</label>
              <input class="input" id="edit-title" maxlength="120" value="${esc(item.title)}" required>
            </div>
            <div class="field">
              <label for="edit-grade">پایه تحصیلی</label>
              <div class="select-wrap">
                <select class="select" id="edit-grade">
                  ${c.grades.map((g) => `<option value="${esc(g.id)}" ${g.id === item.grade.id ? 'selected' : ''}>${esc(g.title)}</option>`).join('')}
                </select>
                ${icon('chevron-down')}
              </div>
            </div>
            <div class="field">
              <label for="edit-subject">درس</label>
              <div class="select-wrap">
                <select class="select" id="edit-subject">
                  ${subjects.map((s) => `<option value="${esc(s.id)}" ${s.id === item.subject.id ? 'selected' : ''}>${esc(s.icon)} ${esc(s.title)}</option>`).join('')}
                </select>
                ${icon('chevron-down')}
              </div>
            </div>
            <div class="field">
              <label for="edit-type">دسته‌ی محتوا</label>
              <div class="select-wrap">
                <select class="select" id="edit-type">
                  ${c.types.map((t) => `<option value="${esc(t.id)}" ${t.id === item.type.id ? 'selected' : ''}>${esc(t.icon)} ${esc(t.title)}</option>`).join('')}
                </select>
                ${icon('chevron-down')}
              </div>
            </div>
            <div class="field">
              <label for="edit-teacher">نام دبیر</label>
              <input class="input" id="edit-teacher" maxlength="60" value="${esc(item.teacher)}" placeholder="اختیاری">
            </div>
            <div class="field">
              <label for="edit-year">سال تحصیلی</label>
              <input class="input" id="edit-year" maxlength="24" value="${esc(item.year)}" placeholder="مثلاً ۱۴۰۴–۱۴۰۵">
            </div>
            <div class="field span-2">
              <label for="edit-description">توضیحات</label>
              <textarea class="textarea" id="edit-description" maxlength="1200" rows="4" placeholder="توضیح کوتاه درباره‌ی این فایل…">${esc(item.description)}</textarea>
            </div>
          </div>
          <div id="edit-item-error"></div>
          <div class="a-modal-note mt-2">${icon('info')}<span>فایل PDF قابل تعویض نیست؛ فقط اطلاعات و دسته‌بندی آن تغییر می‌کند.</span></div>
        </div>
        <div class="modal-foot">
          <button type="submit" class="btn btn-primary">${icon('save')} ذخیره‌ی تغییرات</button>
          <button type="button" class="btn btn-ghost" data-action="close-modal">انصراف</button>
        </div>
      </form>`,
      { size: 'modal-lg' }
    );

    const gradeSelect = modal.el.querySelector('#edit-grade');
    const subjectSelect = modal.el.querySelector('#edit-subject');
    gradeSelect.addEventListener('change', () => {
      subjectSelect.innerHTML = subjectOptionsFor(gradeSelect.value);
      if (!subjectSelect.value && subjectSelect.options.length) subjectSelect.selectedIndex = 0;
    });

    modal.el.querySelector('#edit-item-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const errorBox = form.querySelector('#edit-item-error');
      const title = String(form.querySelector('#edit-title').value || '').trim();
      if (title.length < 3) {
        showFormMessage(errorBox, 'عنوان فایل باید حداقل ۳ نویسه باشد.');
        return;
      }
      const body = {
        title,
        description: String(form.querySelector('#edit-description').value || '').trim(),
        teacher: String(form.querySelector('#edit-teacher').value || '').trim(),
        year: String(form.querySelector('#edit-year').value || '').trim(),
        gradeId: gradeSelect.value,
        subjectId: subjectSelect.value,
        typeId: form.querySelector('#edit-type').value,
      };
      const btn = form.querySelector('[type="submit"]');
      setButtonLoading(btn, true, 'در حال ذخیره…');
      try {
        await api(`/items/${encodeURIComponent(item.id)}`, { method: 'PATCH', body });
        modal.close();
        toast('اطلاعات فایل با موفقیت به‌روز شد.');
        await route();
      } catch (err) {
        showFormMessage(errorBox, err.message || 'ویرایش فایل انجام نشد.');
        setButtonLoading(btn, false);
      }
    });
  }

  async function deleteContentItem(id) {
    if (!id) return;
    const item = state.content && (state.content.items || []).find((i) => i.id === id);
    const ok = await confirmDialog({
      title: 'حذف فایل',
      message: item
        ? `فایل <b>${esc(item.title)}</b> برای همیشه از درس‌خانه حذف می‌شود. این کار قابل بازگشت نیست.`
        : 'این فایل برای همیشه از درس‌خانه حذف می‌شود. این کار قابل بازگشت نیست.',
      confirmText: 'بله، حذف کن',
    });
    if (!ok) return;
    try {
      await api(`/items/${encodeURIComponent(id)}`, { method: 'DELETE' });
      closeAllModals();
      toast('فایل با موفقیت حذف شد.');
      await refreshCatalog();
      await route();
    } catch (err) {
      toast(err.message || 'حذف فایل انجام نشد.', 'error');
    }
  }

  /* ==========================================================================
     Categories: grades
     ========================================================================== */
  async function afterCatalogChange(message) {
    await refreshCatalog();
    renderShell();
    if (message) toast(message);
    await route();
  }

  function gradeCard(grade) {
    return `<article class="a-cat-card" style="--c1:${esc(grade.color1)};--c2:${esc(grade.color2)}">
      <div class="a-cat-top">
        <div class="a-cat-icon">${esc(grade.numeral)}</div>
        <div style="min-width:0">
          <h3>${esc(grade.title)}</h3>
          <p>${esc(grade.short)} · ترتیب ${num(grade.order)}</p>
        </div>
      </div>
      <p class="a-cat-desc">${esc(grade.description || 'برای این پایه توضیحی ثبت نشده است.')}</p>
      <div class="a-cat-meta">
        <span class="badge">${icon('file-text')} ${num(grade.itemCount || 0)} فایل</span>
        <span class="badge">${icon('book')} ${num(grade.subjectCount || 0)} درس</span>
      </div>
      <div class="a-cat-foot">
        <div class="a-color-dots" title="رنگ پایه">
          <i style="background:${esc(grade.color1)}"></i>
          <i style="background:${esc(grade.color2)}"></i>
        </div>
        <div class="a-cat-actions">
          <button type="button" class="a-icon-btn" data-grade-action="edit" data-id="${esc(grade.id)}" title="ویرایش پایه" aria-label="ویرایش پایه">${icon('edit')}</button>
          <button type="button" class="a-icon-btn danger" data-grade-action="delete" data-id="${esc(grade.id)}" title="حذف پایه" aria-label="حذف پایه">${icon('trash')}</button>
        </div>
      </div>
    </article>`;
  }

  async function renderGrades(view, seq) {
    if (!state.catalog) await refreshCatalog();
    const c = state.catalog;
    if (seq !== state.routeSeq) return;
    view.innerHTML = `
      ${pageHead({
        eyebrow: `${icon('graduation')} ساختار تحصیلی`,
        title: 'پایه‌های تحصیلی',
        desc: 'پایه‌های سایت را مدیریت کن. هر پایه رنگ، عنوان کوتاه و ترتیب نمایش مخصوص خودش را دارد.',
        actions: `<button class="btn btn-primary" data-action="add-grade">${icon('plus')} افزودن پایه</button>`,
      })}
      ${
        c.grades.length
          ? `<div class="a-cat-grid">${c.grades.map(gradeCard).join('')}</div>`
          : emptyState({
              iconName: 'graduation',
              title: 'هنوز پایه‌ای ساخته نشده',
              text: 'برای شروع، اولین پایه تحصیلی را اضافه کن تا بتوانی درس‌ها و فایل‌ها را به آن نسبت بدهی.',
              action: `<button class="btn btn-primary" data-action="add-grade">${icon('plus')} افزودن پایه</button>`,
            })
      }`;
  }

  function colorField({ id, label, value }) {
    return `<div class="field">
      <label for="${id}">${esc(label)}</label>
      <div class="a-color-row">
        <input type="color" id="${id}" value="${esc(value)}" aria-label="${esc(label)}">
        <input class="input" id="${id}-hex" maxlength="7" value="${esc(value)}" dir="ltr" aria-label="کد رنگ">
      </div>
    </div>`;
  }

  function bindColorPair(root, id1, id2) {
    [[id1, id2], [id2, id1]].forEach(([id]) => {
      const picker = root.querySelector(`#${id}`);
      const hex = root.querySelector(`#${id}-hex`);
      if (!picker || !hex) return;
      picker.addEventListener('input', () => {
        hex.value = picker.value;
      });
      hex.addEventListener('input', () => {
        if (/^#[0-9a-f]{6}$/i.test(hex.value)) picker.value = hex.value;
      });
    });
  }

  function openGradeModal(grade = null) {
    const editing = Boolean(grade);
    const c = state.catalog || { grades: [] };
    const color1 = (grade && grade.color1) || PALETTE[(c.grades.length + 1) % PALETTE.length];
    const color2 = (grade && grade.color2) || PALETTE[(c.grades.length + 3) % PALETTE.length];
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon('graduation')}</div>
        <div>
          <div class="modal-title">${editing ? 'ویرایش پایه' : 'افزودن پایه‌ی جدید'}</div>
          <div class="modal-sub">${editing ? 'اطلاعات این پایه را به‌روز کن.' : 'یک پایه‌ی تحصیلی تازه به درس‌خانه اضافه کن.'}</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <form id="grade-form" data-id="${editing ? esc(grade.id) : ''}" novalidate>
        <div class="modal-body">
          <div class="a-form-grid">
            <div class="field">
              <label for="grade-title">عنوان پایه</label>
              <input class="input" id="grade-title" maxlength="40" value="${editing ? esc(grade.title) : ''}" placeholder="مثلاً پایه دهم" required autofocus>
            </div>
            <div class="field">
              <label for="grade-short">عنوان کوتاه</label>
              <input class="input" id="grade-short" maxlength="20" value="${editing ? esc(grade.short) : ''}" placeholder="مثلاً دهم" required>
            </div>
            <div class="field">
              <label for="grade-numeral">عدد / نشانه</label>
              <input class="input" id="grade-numeral" maxlength="4" value="${editing ? esc(grade.numeral) : ''}" placeholder="مثلاً ۱۰" required>
            </div>
            <div class="field">
              <label for="grade-order">ترتیب نمایش</label>
              <input class="input" id="grade-order" type="number" min="0" max="999" value="${editing ? Number(grade.order) || 0 : c.grades.length + 1}">
            </div>
            <div class="field span-2">
              <label for="grade-description">توضیح کوتاه</label>
              <input class="input" id="grade-description" maxlength="200" value="${editing ? esc(grade.description) : ''}" placeholder="یک توضیح کوتاه درباره‌ی این پایه…">
            </div>
            ${colorField({ id: 'grade-color1', label: 'رنگ اصلی', value: color1 })}
            ${colorField({ id: 'grade-color2', label: 'رنگ گرادیان', value: color2 })}
          </div>
          <div id="grade-form-error"></div>
        </div>
        <div class="modal-foot">
          <button type="submit" class="btn btn-primary">${icon('save')} ${editing ? 'ذخیره‌ی تغییرات' : 'ساخت پایه'}</button>
          <button type="button" class="btn btn-ghost" data-action="close-modal">انصراف</button>
        </div>
      </form>`,
      { size: 'modal-lg' }
    );

    bindColorPair(modal.el, 'grade-color1', 'grade-color2');

    modal.el.querySelector('#grade-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const errorBox = form.querySelector('#grade-form-error');
      const title = String(form.querySelector('#grade-title').value || '').trim();
      const short = String(form.querySelector('#grade-short').value || '').trim();
      const numeral = String(form.querySelector('#grade-numeral').value || '').trim();
      if (title.length < 2) return showFormMessage(errorBox, 'عنوان پایه را وارد کنید.');
      if (!short) return showFormMessage(errorBox, 'عنوان کوتاه پایه را وارد کنید.');
      if (!numeral) return showFormMessage(errorBox, 'عدد یا نشانه‌ی پایه را وارد کنید.');
      const body = {
        title,
        short,
        numeral,
        description: String(form.querySelector('#grade-description').value || '').trim(),
        order: Number(form.querySelector('#grade-order').value) || 0,
        color1: form.querySelector('#grade-color1').value,
        color2: form.querySelector('#grade-color2').value,
      };
      const btn = form.querySelector('[type="submit"]');
      setButtonLoading(btn, true, 'در حال ذخیره…');
      try {
        await api(editing ? `/admin/grades/${encodeURIComponent(grade.id)}` : '/admin/grades', {
          method: editing ? 'PATCH' : 'POST',
          body,
        });
        modal.close();
        await afterCatalogChange(editing ? 'پایه با موفقیت ویرایش شد.' : 'پایه‌ی جدید ساخته شد.');
      } catch (err) {
        showFormMessage(errorBox, err.message || 'ذخیره‌ی پایه انجام نشد.');
        setButtonLoading(btn, false);
      }
    });
  }

  async function deleteGrade(grade) {
    if (!grade) return;
    const ok = await confirmDialog({
      title: 'حذف پایه',
      message: `پایه‌ی <b>${esc(grade.title)}</b> حذف می‌شود. اگر فایلی در این پایه وجود داشته باشد، حذف انجام نمی‌شود.`,
      confirmText: 'بله، حذف کن',
    });
    if (!ok) return;
    try {
      await api(`/admin/grades/${encodeURIComponent(grade.id)}`, { method: 'DELETE' });
      await afterCatalogChange('پایه حذف شد.');
    } catch (err) {
      toast(err.message || 'حذف پایه انجام نشد.', 'error');
    }
  }

  /* ==========================================================================
     Categories: subjects
     ========================================================================== */
  function subjectCard(subject) {
    const c = state.catalog || { grades: [] };
    const grades = c.grades.filter((g) => subject.gradeIds.includes(g.id));
    return `<article class="a-subject-card">
      <span class="a-subject-icon">${esc(subject.icon)}</span>
      <div class="a-subject-body">
        <h3>${esc(subject.title)}</h3>
        <p>${num(subject.itemCount || 0)} فایل · ترتیب ${num(subject.order)}</p>
        <div class="a-subject-grades">
          ${grades.length ? grades.map((g) => `<span class="badge">${esc(g.short || g.title)}</span>`).join('') : '<span class="badge danger">بدون پایه</span>'}
        </div>
      </div>
      <div class="a-subject-actions">
        <button type="button" class="a-icon-btn" data-subject-action="edit" data-id="${esc(subject.id)}" title="ویرایش درس" aria-label="ویرایش درس">${icon('edit')}</button>
        <button type="button" class="a-icon-btn danger" data-subject-action="delete" data-id="${esc(subject.id)}" title="حذف درس" aria-label="حذف درس">${icon('trash')}</button>
      </div>
    </article>`;
  }

  async function renderSubjects(view, seq) {
    if (!state.catalog) await refreshCatalog();
    const c = state.catalog;
    if (seq !== state.routeSeq) return;
    view.innerHTML = `
      ${pageHead({
        eyebrow: `${icon('book')} ساختار درسی`,
        title: 'درس‌ها',
        desc: 'درس‌ها را به پایه‌های مربوط وصل کن. هر درس می‌تواند در یک یا چند پایه ارائه شود.',
        actions: `<button class="btn btn-primary" data-action="add-subject">${icon('plus')} افزودن درس</button>`,
      })}
      ${
        c.subjects.length
          ? `<div class="a-subject-grid">${c.subjects.map(subjectCard).join('')}</div>`
          : emptyState({
              iconName: 'book',
              title: 'هنوز درسی ثبت نشده',
              text: 'اولین درس را اضافه کن و مشخص کن در کدام پایه‌ها ارائه می‌شود.',
              action: `<button class="btn btn-primary" data-action="add-subject">${icon('plus')} افزودن درس</button>`,
            })
      }`;
  }

  function emojiGrid(selected) {
    return `<div class="a-emoji-grid" id="emoji-grid">
      ${EMOJIS.map((emoji) => `<button type="button" class="a-emoji-btn ${emoji === selected ? 'active' : ''}" data-emoji="${esc(emoji)}" aria-label="انتخاب آیکون ${esc(emoji)}">${esc(emoji)}</button>`).join('')}
    </div>`;
  }

  function bindEmojiPicker(root) {
    const input = root.querySelector('#subject-icon') || root.querySelector('#type-icon');
    const grid = root.querySelector('#emoji-grid');
    if (!input || !grid) return;
    grid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-emoji]');
      if (!btn) return;
      input.value = btn.dataset.emoji;
      grid.querySelectorAll('[data-emoji]').forEach((b) => b.classList.toggle('active', b === btn));
      input.focus();
    });
    input.addEventListener('input', () => {
      grid.querySelectorAll('[data-emoji]').forEach((b) => b.classList.toggle('active', b.dataset.emoji === input.value));
    });
  }

  function openSubjectModal(subject = null) {
    const editing = Boolean(subject);
    const c = state.catalog || { grades: [], subjects: [] };
    const selectedIcon = (subject && subject.icon) || '📘';
    const selectedGrades = subject ? subject.gradeIds : c.grades.slice(0, 1).map((g) => g.id);
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon('book')}</div>
        <div>
          <div class="modal-title">${editing ? 'ویرایش درس' : 'افزودن درس جدید'}</div>
          <div class="modal-sub">${editing ? 'اطلاعات درس و پایه‌های آن را به‌روز کن.' : 'یک درس تازه بساز و آن را به پایه‌ها وصل کن.'}</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <form id="subject-form" data-id="${editing ? esc(subject.id) : ''}" novalidate>
        <div class="modal-body">
          <div class="a-form-grid">
            <div class="field">
              <label for="subject-title">نام درس</label>
              <input class="input" id="subject-title" maxlength="40" value="${editing ? esc(subject.title) : ''}" placeholder="مثلاً ریاضی" required autofocus>
            </div>
            <div class="field">
              <label for="subject-icon">آیکون درس</label>
              <input class="input" id="subject-icon" maxlength="8" value="${esc(selectedIcon)}" placeholder="یک ایموجی">
              ${emojiGrid(selectedIcon)}
            </div>
            <div class="field">
              <label for="subject-order">ترتیب نمایش</label>
              <input class="input" id="subject-order" type="number" min="0" max="999" value="${editing ? Number(subject.order) || 0 : c.subjects.length + 1}">
            </div>
            <div class="field span-2">
              <label>پایه‌های ارائه‌دهنده</label>
              <div class="a-check-grid">
                ${
                  c.grades.length
                    ? c.grades
                        .map(
                          (g) => `<label class="a-check-chip">
                            <input type="checkbox" name="subject-grade" value="${esc(g.id)}" ${selectedGrades.includes(g.id) ? 'checked' : ''}>
                            <span>${esc(g.title)}</span>
                          </label>`
                        )
                        .join('')
                    : '<span class="a-muted">ابتدا یک پایه بساز.</span>'
                }
              </div>
              <span class="field-hint">درس باید حداقل به یک پایه اختصاص داده شود.</span>
            </div>
          </div>
          <div id="subject-form-error"></div>
        </div>
        <div class="modal-foot">
          <button type="submit" class="btn btn-primary">${icon('save')} ${editing ? 'ذخیره‌ی تغییرات' : 'ساخت درس'}</button>
          <button type="button" class="btn btn-ghost" data-action="close-modal">انصراف</button>
        </div>
      </form>`,
      { size: 'modal-lg' }
    );

    bindEmojiPicker(modal.el);

    modal.el.querySelector('#subject-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const errorBox = form.querySelector('#subject-form-error');
      const title = String(form.querySelector('#subject-title').value || '').trim();
      const iconValue = String(form.querySelector('#subject-icon').value || '').trim();
      const gradeIds = [...form.querySelectorAll('input[name="subject-grade"]:checked')].map((input) => input.value);
      if (title.length < 2) return showFormMessage(errorBox, 'نام درس را وارد کنید.');
      if (!iconValue) return showFormMessage(errorBox, 'یک آیکون برای درس انتخاب کنید.');
      if (!gradeIds.length) return showFormMessage(errorBox, 'حداقل یک پایه انتخاب کنید.');
      const body = {
        title,
        icon: iconValue,
        gradeIds,
        order: Number(form.querySelector('#subject-order').value) || 0,
      };
      const btn = form.querySelector('[type="submit"]');
      setButtonLoading(btn, true, 'در حال ذخیره…');
      try {
        await api(editing ? `/admin/subjects/${encodeURIComponent(subject.id)}` : '/admin/subjects', {
          method: editing ? 'PATCH' : 'POST',
          body,
        });
        modal.close();
        await afterCatalogChange(editing ? 'درس با موفقیت ویرایش شد.' : 'درس جدید ساخته شد.');
      } catch (err) {
        showFormMessage(errorBox, err.message || 'ذخیره‌ی درس انجام نشد.');
        setButtonLoading(btn, false);
      }
    });
  }

  async function deleteSubject(subject) {
    if (!subject) return;
    const ok = await confirmDialog({
      title: 'حذف درس',
      message: `درس <b>${esc(subject.title)}</b> حذف می‌شود. اگر فایلی برای این درس ثبت شده باشد، حذف انجام نمی‌شود.`,
      confirmText: 'بله، حذف کن',
    });
    if (!ok) return;
    try {
      await api(`/admin/subjects/${encodeURIComponent(subject.id)}`, { method: 'DELETE' });
      await afterCatalogChange('درس حذف شد.');
    } catch (err) {
      toast(err.message || 'حذف درس انجام نشد.', 'error');
    }
  }

  /* ==========================================================================
     Categories: types
     ========================================================================== */
  function typeCard(type) {
    return `<article class="a-cat-card" style="--c1:${esc(type.color)};--c2:${esc(type.color)}">
      <div class="a-cat-top">
        <div class="a-cat-icon" style="background:linear-gradient(140deg, ${esc(type.color)}, ${esc(type.color)}cc)">${esc(type.icon)}</div>
        <div style="min-width:0">
          <h3>${esc(type.title)}</h3>
          <p>ترتیب ${num(type.order)}</p>
        </div>
      </div>
      <p class="a-cat-desc">${esc(type.description || 'برای این دسته توضیحی ثبت نشده است.')}</p>
      <div class="a-cat-meta">
        <span class="badge">${icon('file-text')} ${num(type.itemCount || 0)} فایل</span>
      </div>
      <div class="a-cat-foot">
        <div class="a-color-dots" title="رنگ دسته"><i style="background:${esc(type.color)}"></i></div>
        <div class="a-cat-actions">
          <button type="button" class="a-icon-btn" data-type-action="edit" data-id="${esc(type.id)}" title="ویرایش دسته" aria-label="ویرایش دسته">${icon('edit')}</button>
          <button type="button" class="a-icon-btn danger" data-type-action="delete" data-id="${esc(type.id)}" title="حذف دسته" aria-label="حذف دسته">${icon('trash')}</button>
        </div>
      </div>
    </article>`;
  }

  async function renderTypes(view, seq) {
    if (!state.catalog) await refreshCatalog();
    const c = state.catalog;
    if (seq !== state.routeSeq) return;
    view.innerHTML = `
      ${pageHead({
        eyebrow: `${icon('layers')} دسته‌بندی محتوا`,
        title: 'دسته‌های محتوا',
        desc: 'نوع محتواهایی مثل «نمونه سوال» و «جزوه» را مدیریت کن؛ هر دسته آیکون و رنگ اختصاصی دارد.',
        actions: `<button class="btn btn-primary" data-action="add-type">${icon('plus')} افزودن دسته</button>`,
      })}
      ${
        c.types.length
          ? `<div class="a-cat-grid">${c.types.map(typeCard).join('')}</div>`
          : emptyState({
              iconName: 'layers',
              title: 'هنوز دسته‌ای ساخته نشده',
              text: 'برای شروع، دسته‌های اصلی محتوا مثل نمونه سوال و جزوه را اضافه کن.',
              action: `<button class="btn btn-primary" data-action="add-type">${icon('plus')} افزودن دسته</button>`,
            })
      }`;
  }

  function openTypeModal(type = null) {
    const editing = Boolean(type);
    const c = state.catalog || { types: [] };
    const selectedIcon = (type && type.icon) || '📄';
    const color = (type && type.color) || PALETTE[c.types.length % PALETTE.length];
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${icon('layers')}</div>
        <div>
          <div class="modal-title">${editing ? 'ویرایش دسته' : 'افزودن دسته‌ی جدید'}</div>
          <div class="modal-sub">${editing ? 'اطلاعات این دسته را به‌روز کن.' : 'یک نوع محتوای تازه برای درس‌خانه بساز.'}</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <form id="type-form" data-id="${editing ? esc(type.id) : ''}" novalidate>
        <div class="modal-body">
          <div class="a-form-grid">
            <div class="field">
              <label for="type-title">نام دسته</label>
              <input class="input" id="type-title" maxlength="40" value="${editing ? esc(type.title) : ''}" placeholder="مثلاً آزمون جامع" required autofocus>
            </div>
            <div class="field">
              <label for="type-icon">آیکون دسته</label>
              <input class="input" id="type-icon" maxlength="8" value="${esc(selectedIcon)}" placeholder="یک ایموجی">
              ${emojiGrid(selectedIcon)}
            </div>
            <div class="field span-2">
              <label for="type-description">توضیح کوتاه</label>
              <input class="input" id="type-description" maxlength="160" value="${editing ? esc(type.description) : ''}" placeholder="این دسته شامل چه فایل‌هایی است؟">
            </div>
            ${colorField({ id: 'type-color', label: 'رنگ دسته', value: color })}
            <div class="field">
              <label for="type-order">ترتیب نمایش</label>
              <input class="input" id="type-order" type="number" min="0" max="999" value="${editing ? Number(type.order) || 0 : c.types.length + 1}">
            </div>
          </div>
          <div id="type-form-error"></div>
        </div>
        <div class="modal-foot">
          <button type="submit" class="btn btn-primary">${icon('save')} ${editing ? 'ذخیره‌ی تغییرات' : 'ساخت دسته'}</button>
          <button type="button" class="btn btn-ghost" data-action="close-modal">انصراف</button>
        </div>
      </form>`,
      { size: 'modal-lg' }
    );

    bindEmojiPicker(modal.el);
    const colorPicker = modal.el.querySelector('#type-color');
    const colorHex = modal.el.querySelector('#type-color-hex');
    if (colorPicker && colorHex) {
      colorPicker.addEventListener('input', () => {
        colorHex.value = colorPicker.value;
      });
      colorHex.addEventListener('input', () => {
        if (/^#[0-9a-f]{6}$/i.test(colorHex.value)) colorPicker.value = colorHex.value;
      });
    }

    modal.el.querySelector('#type-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const errorBox = form.querySelector('#type-form-error');
      const title = String(form.querySelector('#type-title').value || '').trim();
      const iconValue = String(form.querySelector('#type-icon').value || '').trim();
      if (title.length < 2) return showFormMessage(errorBox, 'نام دسته را وارد کنید.');
      if (!iconValue) return showFormMessage(errorBox, 'یک آیکون برای دسته انتخاب کنید.');
      const body = {
        title,
        icon: iconValue,
        description: String(form.querySelector('#type-description').value || '').trim(),
        color: form.querySelector('#type-color').value,
        order: Number(form.querySelector('#type-order').value) || 0,
      };
      const btn = form.querySelector('[type="submit"]');
      setButtonLoading(btn, true, 'در حال ذخیره…');
      try {
        await api(editing ? `/admin/types/${encodeURIComponent(type.id)}` : '/admin/types', {
          method: editing ? 'PATCH' : 'POST',
          body,
        });
        modal.close();
        await afterCatalogChange(editing ? 'دسته با موفقیت ویرایش شد.' : 'دسته‌ی جدید ساخته شد.');
      } catch (err) {
        showFormMessage(errorBox, err.message || 'ذخیره‌ی دسته انجام نشد.');
        setButtonLoading(btn, false);
      }
    });
  }

  async function deleteType(type) {
    if (!type) return;
    const ok = await confirmDialog({
      title: 'حذف دسته',
      message: `دسته‌ی <b>${esc(type.title)}</b> حذف می‌شود. اگر فایلی در این دسته وجود داشته باشد، حذف انجام نمی‌شود.`,
      confirmText: 'بله، حذف کن',
    });
    if (!ok) return;
    try {
      await api(`/admin/types/${encodeURIComponent(type.id)}`, { method: 'DELETE' });
      await afterCatalogChange('دسته حذف شد.');
    } catch (err) {
      toast(err.message || 'حذف دسته انجام نشد.', 'error');
    }
  }

  /* ==========================================================================
     Global events
     ========================================================================== */
  function findGrade(id) {
    return ((state.catalog && state.catalog.grades) || []).find((g) => g.id === id) || null;
  }

  function findSubject(id) {
    return ((state.catalog && state.catalog.subjects) || []).find((s) => s.id === id) || null;
  }

  function findType(id) {
    return ((state.catalog && state.catalog.types) || []).find((t) => t.id === id) || null;
  }

  function bindGlobal() {
    document.addEventListener('click', async (event) => {
      const themeBtn = event.target.closest('[data-theme-toggle]');
      if (themeBtn) {
        event.preventDefault();
        toggleTheme();
        return;
      }

      const actionEl = event.target.closest('[data-action]');
      if (actionEl) {
        const action = actionEl.dataset.action;
        if (action === 'logout') {
          event.preventDefault();
          await doLogout();
          return;
        }
        if (action === 'open-sidebar') {
          openSidebar();
          return;
        }
        if (action === 'close-sidebar') {
          closeSidebar();
          return;
        }
        if (action === 'close-modal') {
          closeTopModal();
          return;
        }
        if (action === 'retry') {
          await route();
          return;
        }
        if (action === 'toggle-password') {
          const target = document.getElementById(actionEl.dataset.target || '');
          if (target) {
            const show = target.type === 'password';
            target.type = show ? 'text' : 'password';
            actionEl.innerHTML = icon(show ? 'eye-off' : 'eye');
            actionEl.setAttribute('aria-label', show ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور');
          }
          return;
        }
        if (action === 'refresh-users') {
          event.preventDefault();
          await route();
          toast('لیست حساب‌ها به‌روز شد.', 'info');
          return;
        }
        if (action === 'add-user') {
          createAccount('user');
          return;
        }
        if (action === 'add-admin') {
          createAccount('admin');
          return;
        }
        if (action === 'clear-users-search') {
          const input = document.getElementById('users-search');
          if (input) input.value = '';
          applyUsersFilter('');
          return;
        }
        if (action === 'add-grade') {
          openGradeModal();
          return;
        }
        if (action === 'add-subject') {
          openSubjectModal();
          return;
        }
        if (action === 'add-type') {
          openTypeModal();
          return;
        }
        if (action === 'add-item') {
          await openContentCreate();
          return;
        }
        if (action === 'clear-content-filter') {
          event.preventDefault();
          await clearContentFilter();
          return;
        }
      }

      const userBtn = event.target.closest('[data-user-action]');
      if (userBtn) {
        const user = findUser(userBtn.dataset.id);
        if (!user) return;
        const kind = userBtn.dataset.userAction;
        if (kind === 'reveal') revealPassword(user);
        else if (kind === 'reset') resetPassword(user);
        else if (kind === 'renew') renewSubscription(user);
        else if (kind === 'ban') await toggleBan(user);
        else if (kind === 'delete') await deleteUser(user);
        return;
      }

      const gradeBtn = event.target.closest('[data-grade-action]');
      if (gradeBtn) {
        const grade = findGrade(gradeBtn.dataset.id);
        if (!grade) return;
        if (gradeBtn.dataset.gradeAction === 'edit') openGradeModal(grade);
        else if (gradeBtn.dataset.gradeAction === 'delete') await deleteGrade(grade);
        return;
      }

      const subjectBtn = event.target.closest('[data-subject-action]');
      if (subjectBtn) {
        const subject = findSubject(subjectBtn.dataset.id);
        if (!subject) return;
        if (subjectBtn.dataset.subjectAction === 'edit') openSubjectModal(subject);
        else if (subjectBtn.dataset.subjectAction === 'delete') await deleteSubject(subject);
        return;
      }

      const typeBtn = event.target.closest('[data-type-action]');
      if (typeBtn) {
        const type = findType(typeBtn.dataset.id);
        if (!type) return;
        if (typeBtn.dataset.typeAction === 'edit') openTypeModal(type);
        else if (typeBtn.dataset.typeAction === 'delete') await deleteType(type);
        return;
      }

      const contentBtn = event.target.closest('[data-content-action]');
      if (contentBtn) {
        const id = contentBtn.dataset.id;
        const kind = contentBtn.dataset.contentAction;
        if (kind === 'preview') await openContentPreview(id);
        else if (kind === 'edit') {
          closeAllModals();
          await openContentEdit(id);
        } else if (kind === 'delete') {
          closeAllModals();
          await deleteContentItem(id);
        }
        return;
      }

      const pageBtn = event.target.closest('[data-content-page]');
      if (pageBtn) {
        if (!pageBtn.disabled) await goContentPage(pageBtn.dataset.contentPage);
        return;
      }

      if (event.target.closest('.admin-nav a')) closeSidebar();
    });

    document.addEventListener('submit', async (event) => {
      const form = event.target;
      if (form.id === 'admin-login-form') {
        event.preventDefault();
        await submitLogin(form);
      } else if (form.id === 'content-filter-form') {
        event.preventDefault();
        await applyContentFilter();
      }
    });

    document.addEventListener('input', (event) => {
      if (event.target && event.target.id === 'users-search') {
        applyUsersFilter(event.target.value);
      }
    });

    document.addEventListener('change', (event) => {
      if (event.target && event.target.id === 'content-grade') {
        const subjectSelect = document.getElementById('content-subject');
        if (subjectSelect) {
          subjectSelect.innerHTML = `<option value="">همه‌ی درس‌ها</option>${subjectOptionsFor(event.target.value)}`;
        }
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (modalStack.length) closeTopModal();
        else closeSidebar();
      }
    });

    window.addEventListener('hashchange', () => {
      if (state.user) route();
    });
  }

  init();
})();
