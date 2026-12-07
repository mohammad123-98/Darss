/* ==========================================================================
   درس‌خانه — client application
   ========================================================================== */
(() => {
  'use strict';

  const app = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');

  /* ------------------------------------------------------------------ icons */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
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
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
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
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 21a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18.5 14.5A6.5 6.5 0 0 1 22 21"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8Z"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    sparkles: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8Z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9Z"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    external: '<path d="M14 3h7v7"/><path d="M21 3 11 13"/><path d="M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/>',
    alert: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    graduation: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 9v6"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    cloud: '<path d="M17.5 19a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.6 1.5A3.8 3.8 0 0 0 7 19Z"/><path d="M12 13v6"/><path d="m9.5 15.5 2.5-2.5 2.5 2.5"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  };

  const PALETTE = ['#6d5efc', '#0ea5a0', '#f59e0b', '#ec4899', '#0ea5e9', '#8b5cf6', '#14b8a6', '#f43f5e', '#6366f1', '#84cc16'];

  /* ------------------------------------------------------------------ state */
  const state = {
    user: null,
    catalog: null,
    routeSeq: 0,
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
  const todayFmt = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' });

  function formatDate(ts) {
    if (!ts) return '—';
    try {
      return dateFmt.format(new Date(ts));
    } catch {
      return '—';
    }
  }

  function timeAgo(ts) {
    const diff = Date.now() - Number(ts || 0);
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
    return `${num((b / (1024 * 1024)).toFixed(1))} مگابایت`;
  }

  function initials(name) {
    const clean = String(name || '').trim();
    return clean ? clean.charAt(0) : 'د';
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return 'شب بخیر';
    if (h < 12) return 'صبح بخیر';
    if (h < 17) return 'ظهر بخیر';
    if (h < 21) return 'عصر بخیر';
    return 'شب بخیر';
  }

  function faYear() {
    try {
      return new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());
    } catch {
      return '۱۴۰۴';
    }
  }

  function tint(index) {
    return PALETTE[index % PALETTE.length];
  }

  function typeTint(type) {
    return type && /^#[0-9a-f]{6}$/i.test(type.color || '') ? type.color : '#6d5efc';
  }

  function subjectPickerHref(gradeId, subjectId) {
    return `#/grade/${encodeURIComponent(gradeId)}/subject/${encodeURIComponent(subjectId)}`;
  }

  function listHref(gradeId, subjectId, typeId) {
    return `#/grade/${encodeURIComponent(gradeId)}/subject/${encodeURIComponent(subjectId)}/${encodeURIComponent(typeId)}`;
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

  /* ------------------------------------------------------------- theme + nav */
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

  function setActiveNav() {
    const raw = location.hash.replace(/^#/, '') || '/';
    let active = 'home';
    if (raw.startsWith('/search')) active = 'search';
    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.classList.toggle('active', link.dataset.nav === active);
    });
  }

  /* ------------------------------------------------------------------ toast */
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

  /* ==========================================================================
     Login screen
     ========================================================================== */
  async function renderLoginView(notice = '') {
    closeAllModals();
    document.title = 'ورود | درس‌خانه';
    let stats = {};
    let grades = [];
    try {
      const data = await api('/public/stats');
      stats = data.stats || {};
      grades = data.grades || [];
    } catch {
      stats = {};
    }
    const expiryNotice =
      notice || '';
    app.innerHTML = `
      <div class="auth">
        <section class="auth-showcase">
          <div class="showcase-top">
            <a class="brand brand-light" href="/" aria-label="درس‌خانه">
              <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none"><path d="M6 8.5A2.5 2.5 0 0 1 8.5 6H16v20H8.5A2.5 2.5 0 0 1 6 23.5v-15Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 6h7.5A2.5 2.5 0 0 1 26 8.5v15a2.5 2.5 0 0 1-2.5 2.5H16V6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 12h2.5M10 16h2.5M19.5 12H22M19.5 16H22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              </span>
              <span class="brand-text"><b>درس‌خانه</b><small>خانه‌ی جزوه و نمونه سوال</small></span>
            </a>
            <div class="showcase-top-actions">
              <button class="icon-btn icon-btn-light" data-theme-toggle data-action="theme" title="حالت شب" aria-label="تغییر حالت نمایش"></button>
              <a class="showcase-link" href="/admin">${icon('shield')} ورود مدیر</a>
            </div>
          </div>

          <div class="showcase-copy">
            <span class="eyebrow-pill">${icon('sparkles')} دسترسی ویژه‌ی اعضا</span>
            <h1>جزوه‌ها و نمونه‌سوال‌ها<br><span class="grad-text">همیشه در دسترس</span></h1>
            <p>با حساب کاربری خود وارد شوید و به جزوه‌ها، نمونه‌سوال‌ها و فایل‌های آموزشی پایه‌های هفتم، هشتم و نهم دسترسی کامل داشته باشید.</p>
            <ul class="feature-list">
              <li><span class="check-dot">${icon('check')}</span> مشاهده و دانلود همه‌ی فایل‌های منتشرشده</li>
              <li><span class="check-dot">${icon('check')}</span> دسترسی به تفکیک پایه، درس و نوع محتوا</li>
              <li><span class="check-dot">${icon('check')}</span> جستجوی سریع بین جزوه‌ها و نمونه‌سوال‌ها</li>
            </ul>
            <div class="showcase-stats">
              <div><b>${num(stats.items || 0)}</b><small>فایل در دسترس</small></div>
              <div><b>${num(stats.subjects || 0)}</b><small>درس فعال</small></div>
              <div><b>${num(grades.length || stats.grades || 3)}</b><small>پایه تحصیلی</small></div>
            </div>
          </div>

          <div class="showcase-foot">
            <span>دسترسی با حساب کاربری · ساخته‌شده توسط مدیر سایت</span>
            <span>© ${faYear()} درس‌خانه</span>
          </div>
        </section>

        <section class="auth-panel">
          <div class="auth-card">
            <div class="auth-card-head">
              <h2>ورود به درس‌خانه</h2>
              <p>برای دیدن و دانلود فایل‌ها، وارد حساب کاربری خود شوید.</p>
            </div>
            <form class="auth-form" id="site-login-form" novalidate>
              <div class="field">
                <label for="site-username">نام کاربری</label>
                <div class="input-wrap">
                  ${icon('user', 'input-icon')}
                  <input class="input has-icon" id="site-username" name="username" type="text" autocomplete="username" placeholder="نام کاربری" maxlength="32" dir="auto" required autofocus>
                </div>
              </div>
              <div class="field">
                <label for="site-password">رمز عبور</label>
                <div class="input-wrap">
                  ${icon('lock', 'input-icon')}
                  <input class="input has-icon has-action" id="site-password" name="password" type="password" autocomplete="current-password" placeholder="رمز عبور" maxlength="100" required>
                  <button type="button" class="input-action" data-action="toggle-password" data-target="site-password" aria-label="نمایش رمز عبور">${icon('eye')}</button>
                </div>
              </div>
              <div id="site-login-error">${expiryNotice ? `<div class="form-error">${icon('alert')}<span>${esc(expiryNotice)}</span></div>` : ''}</div>
              <button class="btn btn-primary btn-lg btn-block" type="submit">
                <span>ورود به حساب</span>
                ${icon('arrow-left')}
              </button>
            </form>
            <div class="auth-terms">حساب کاربری توسط مدیر سایت ساخته می‌شود. اگر حساب ندارید یا اشتراک شما به پایان رسیده، با مدیر تماس بگیرید.</div>
            <a class="auth-admin-link" href="/admin">${icon('shield')} ورود به پنل مدیریت</a>
            <div class="auth-foot">درس‌خانه · © ${faYear()}</div>
          </div>
        </section>
      </div>`;
    updateThemeButtons();
  }

  async function submitSiteLogin(form) {
    const fd = new FormData(form);
    const username = String(fd.get('username') || '').trim();
    const password = String(fd.get('password') || '');
    const errorBox = document.getElementById('site-login-error');
    const btn = form.querySelector('[type="submit"]');
    showFormMessage(errorBox, '');
    if (!username || !password) {
      showFormMessage(errorBox, 'نام کاربری و رمز عبور را وارد کنید.');
      return;
    }
    setButtonLoading(btn, true, 'در حال بررسی…');
    try {
      const data = await api('/auth/login', { method: 'POST', body: { username, password } });
      state.user = data.user;
      state.catalog = null;
      await refreshCatalog();
      renderShell();
      if (!location.hash) history.replaceState(null, '', '#/');
      await route();
      toast(`${state.user.displayName} عزیز، خوش آمدید!`);
    } catch (err) {
      showFormMessage(errorBox, err.message || 'ورود انجام نشد.');
      setButtonLoading(btn, false);
    }
  }

  async function logout() {
    try {
      await api('/auth/logout', { method: 'POST' });
    } catch {
      /* ignore */
    }
    state.user = null;
    state.catalog = null;
    closeAllModals();
    history.replaceState(null, '', '#/');
    await renderLoginView();
    toast('از حساب کاربری خارج شدید.', 'info');
  }

  async function handleAuthLoss(message) {
    if (!state.user) {
      await renderLoginView(message);
      return;
    }
    state.user = null;
    state.catalog = null;
    closeAllModals();
    history.replaceState(null, '', '#/');
    await renderLoginView(message);
  }

  function userMenuHtml() {
    const user = state.user;
    if (!user) return '';
    const expiry = user.role === 'admin' ? 'دسترسی مدیر · بدون محدودیت زمانی' : user.expiresAt ? `اعتبار تا ${formatDate(user.expiresAt)}` : '';
    return `<div class="user-menu" id="user-menu">
      <button type="button" class="user-chip" data-action="toggle-user-menu" aria-haspopup="true" aria-expanded="false">
        <span class="avatar avatar-sm">${esc(initials(user.displayName))}</span>
        <span class="user-chip-name">${esc(user.displayName)}</span>
        ${icon('chevron-down')}
      </button>
      <div class="menu" role="menu">
        <div class="menu-head">
          <b>${esc(user.displayName)}</b>
          <small>@${esc(user.username)}</small>
          ${expiry ? `<span class="menu-meta">${esc(expiry)}</span>` : ''}
        </div>
        ${user.role === 'admin' ? `<a href="/admin" role="menuitem">${icon('shield')} پنل مدیریت</a>` : ''}
        <button type="button" data-action="logout" role="menuitem" class="danger">${icon('logout')} خروج از حساب</button>
      </div>
    </div>`;
  }

  /* ==========================================================================
     App shell
     ========================================================================== */
  function renderShell() {
    app.innerHTML = `
      <header class="topbar">
        <div class="container topbar-inner">
          <a class="brand" href="#/" aria-label="درس‌خانه">
            <span class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none"><path d="M6 8.5A2.5 2.5 0 0 1 8.5 6H16v20H8.5A2.5 2.5 0 0 1 6 23.5v-15Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 6h7.5A2.5 2.5 0 0 1 26 8.5v15a2.5 2.5 0 0 1-2.5 2.5H16V6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 12h2.5M10 16h2.5M19.5 12H22M19.5 16H22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </span>
            <span class="brand-text"><b>درس‌خانه</b><small>خانه‌ی جزوه و نمونه سوال</small></span>
          </a>

          <nav class="main-nav" aria-label="منوی اصلی">
            <a href="#/" data-nav="home">${icon('home')} خانه</a>
            <a href="#/search" data-nav="search">${icon('search')} جستجو</a>
          </nav>

          <div class="topbar-actions">
            <button class="icon-btn" data-theme-toggle data-action="theme" title="حالت شب" aria-label="تغییر حالت نمایش"></button>
            ${userMenuHtml()}
          </div>
        </div>
      </header>

      <main id="view" class="container page"></main>

      <footer class="site-footer">
        <div class="container site-footer-inner">
          <a class="brand" href="#/">
            <span class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none"><path d="M6 8.5A2.5 2.5 0 0 1 8.5 6H16v20H8.5A2.5 2.5 0 0 1 6 23.5v-15Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 6h7.5A2.5 2.5 0 0 1 26 8.5v15a2.5 2.5 0 0 1-2.5 2.5H16V6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
            </span>
            <span class="brand-text"><b>درس‌خانه</b></span>
          </a>
          <span>خانه‌ی جزوه و نمونه سوال برای پایه‌های هفتم، هشتم و نهم · © ${faYear()}</span>
          <div class="site-footer-links">
            <a href="#/">خانه</a>
            <a href="#/search">جستجو</a>
            ${state.user && state.user.role === 'admin' ? '<a href="/admin">پنل مدیریت</a>' : ''}
          </div>
        </div>
      </footer>

      <nav class="mobile-nav" aria-label="منوی موبایل">
        <a href="#/" data-nav="home">${icon('home')}<span>خانه</span></a>
        <a href="#/search" data-nav="search">${icon('search')}<span>جستجو</span></a>
        ${state.user && state.user.role === 'admin' ? `<a href="/admin" data-nav="admin">${icon('shield')}<span>مدیریت</span></a>` : `<button type="button" data-action="logout">${icon('logout')}<span>خروج</span></button>`}
      </nav>`;

    updateThemeButtons();
    setActiveNav();
  }

  async function refreshCatalog() {
    try {
      state.catalog = await api('/catalog');
      return true;
    } catch (err) {
      if (err && (err.status === 401 || err.status === 403)) throw err;
      return false;
    }
  }

  /* ==========================================================================
     Router
     ========================================================================== */
  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [pathPart, queryPart] = raw.split('?');
    return {
      path: pathPart || '/',
      parts: pathPart.split('/').filter(Boolean),
      query: new URLSearchParams(queryPart || ''),
    };
  }

  function loaderHtml() {
    return `<div class="view-loader"><span class="spinner"></span><span>در حال آماده‌سازی…</span></div>`;
  }

  function errorView(err) {
    return `<div class="empty">
      <div class="empty-icon">${icon('alert')}</div>
      <h3>مشکلی پیش آمد</h3>
      <p>${esc((err && err.message) || 'بارگذاری این صفحه ممکن نشد.')}</p>
      <button class="btn btn-soft" data-action="retry">${icon('refresh')} تلاش دوباره</button>
    </div>`;
  }

  function notFoundView(what = 'صفحه') {
    return `<div class="empty">
      <div class="empty-icon">${icon('search')}</div>
      <h3>${esc(what)} پیدا نشد</h3>
      <p>ممکن است این بخش حذف شده یا آدرس آن تغییر کرده باشد.</p>
      <a class="btn btn-primary" href="#/">${icon('home')} بازگشت به خانه</a>
    </div>`;
  }

  async function route() {
    const view = document.getElementById('view');
    if (!view) return;
    const seq = ++state.routeSeq;
    const { parts } = parseHash();
    setActiveNav();
    view.innerHTML = loaderHtml();
    try {
      if (parts.length === 0) {
        await renderDashboard(view, seq);
      } else if (parts[0] === 'grade' && parts[1]) {
        const gid = parts[1];
        if (parts[2] === 'subject' && parts[3]) {
          if (parts[4]) await renderList(view, gid, parts[3], parts[4], seq);
          else await renderSubject(view, gid, parts[3], seq);
        } else {
          await renderGrade(view, gid, seq);
        }
      } else if (parts[0] === 'search') {
        await renderSearch(view, seq);
      } else {
        view.innerHTML = notFoundView();
      }
    } catch (err) {
      if (seq !== state.routeSeq) return;
      if (err && err.status === 401) {
        await handleAuthLoss('');
        return;
      }
      if (err && err.status === 403) {
        await handleAuthLoss(err.message || '');
        return;
      }
      view.innerHTML = errorView(err);
    }
    if (seq === state.routeSeq) window.scrollTo(0, 0);
  }

  /* ==========================================================================
     Shared UI fragments
     ========================================================================== */
  function breadcrumb(parts) {
    return `<nav class="breadcrumb" aria-label="مسیر صفحه">
      <a href="#/">${icon('home')} خانه</a>
      ${parts
        .map((part, index) => {
          const last = index === parts.length - 1;
          const content = last ? `<span class="current">${esc(part.label)}</span>` : `<a href="${part.href}">${esc(part.label)}</a>`;
          return `${icon('chevron-left')}${content}`;
        })
        .join('')}
    </nav>`;
  }

  function sectionHead(title, subtitle, iconName, moreHref, moreText) {
    return `<div class="section-head">
      <div>
        <h2 class="section-title">${icon(iconName)} ${esc(title)}</h2>
        ${subtitle ? `<p class="section-sub">${esc(subtitle)}</p>` : ''}
      </div>
      ${moreHref ? `<a class="link-more" href="${moreHref}">${esc(moreText || 'مشاهده همه')} ${icon('chevron-left')}</a>` : ''}
    </div>`;
  }

  function emptyState({ iconName = 'file', title, text, action = '' }) {
    return `<div class="empty">
      <div class="empty-icon">${icon(iconName)}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
      ${action}
    </div>`;
  }

  function fileCard(item) {
    const c = typeTint(item.type);
    return `<article class="file-card" data-item-id="${esc(item.id)}" style="--c:${esc(c)}">
      <div class="file-card-top">
        <span class="type-pill"><span class="emoji">${esc(item.type.icon)}</span>${esc(item.type.title)}</span>
        <div class="file-top-actions">
          <span class="pdf-chip">PDF</span>
        </div>
      </div>
      <h3 class="file-title">${esc(item.title)}</h3>
      <p class="file-desc">${esc(item.description || 'توضیحی برای این فایل ثبت نشده است.')}</p>
      <div class="file-tags">
        <span>${icon('graduation')} ${esc(item.grade.short || item.grade.title)}</span>
        <span>${icon('book')} ${esc(item.subject.title)}</span>
        ${item.teacher ? `<span>${icon('user')} ${esc(item.teacher)}</span>` : ''}
      </div>
      <div class="file-meta">
        <span class="avatar">${esc(initials(item.uploader.name))}</span>
        <span class="by">${esc(item.uploader.name)}</span>
        <span class="dot"></span>
        <span>${timeAgo(item.createdAt)}</span>
        <span class="dl">${icon('download')} ${num(item.downloads)}</span>
      </div>
      <div class="file-actions">
        <button type="button" class="btn btn-soft" data-action="preview" data-id="${esc(item.id)}">${icon('eye')} مشاهده</button>
        <a class="btn btn-ghost" href="/api/items/${esc(item.id)}/file?download=1" download data-download>${icon('download')} دانلود</a>
      </div>
    </article>`;
  }

  function gradeCard(grade, index) {
    return `<a class="grade-card" href="#/grade/${esc(grade.id)}" style="--c1:${esc(grade.color1)};--c2:${esc(grade.color2)}">
      <span class="grade-num" aria-hidden="true">${esc(grade.numeral)}</span>
      <div class="grade-top">
        <span class="grade-icon">${icon('graduation')}</span>
        <span>
          <b>${esc(grade.title)}</b>
          <small>${num(grade.subjectCount)} درس · ${num(grade.itemCount)} فایل</small>
        </span>
      </div>
      <p class="grade-desc">${esc(grade.description || 'مسیر یادگیری این پایه را مرتب و در دسترس داشته باش.')}</p>
      <div class="grade-foot">
        <span>${icon('layers')} ${num(grade.subjectCount)} درس</span>
        <span>${icon('file')} ${num(grade.itemCount)} فایل</span>
        <span class="grade-arrow">${icon('chevron-left')}</span>
      </div>
    </a>`;
  }

  function subjectCard(subject, gradeId, count, index) {
    const color = tint(index);
    return `<a class="subject-card" href="${subjectPickerHref(gradeId, subject.id)}" style="--tint:${color}">
      <span class="subject-icon">${esc(subject.icon)}</span>
      <span class="subject-info">
        <b>${esc(subject.title)}</b>
        <small>${num(count)} فایل آماده</small>
      </span>
      <span class="subject-arrow">${icon('chevron-left')}</span>
    </a>`;
  }

  function typeCard(type, gradeId, subjectId, count) {
    return `<a class="type-card" href="${listHref(gradeId, subjectId, type.id)}" style="--c:${esc(typeTint(type))}">
      <span class="type-icon">${esc(type.icon)}</span>
      <h3>${esc(type.title)}</h3>
      <p>${esc(type.description || 'فایل‌های این دسته را ببین و دانلود کن.')}</p>
      <div class="type-foot">
        <span class="count">${num(count)} فایل</span>
        <span class="go">مشاهده ${icon('chevron-left')}</span>
      </div>
    </a>`;
  }

  function statCard(iconName, value, label, color) {
    return `<div class="stat-card">
      <span class="stat-icon" style="--tint:${color}">${icon(iconName)}</span>
      <span><b>${num(value)}</b><small>${esc(label)}</small></span>
    </div>`;
  }

  function gradeBreadcrumb(grade) {
    return [
      { label: grade.title, href: `#/grade/${grade.id}` },
    ];
  }

  /* ==========================================================================
     Dashboard
     ========================================================================== */
  async function renderDashboard(view, seq) {
    document.title = 'درس‌خانه | خانه';
    let c = state.catalog;
    if (!c) {
      await refreshCatalog();
      c = state.catalog;
    }
    if (!c) throw new Error('اطلاعات سایت بارگذاری نشد. صفحه را دوباره باز کنید.');
    if (seq !== state.routeSeq) return;

    const grades = c.grades;
    const subjects = [...c.subjects].sort((a, b) => b.itemCount - a.itemCount).slice(0, 8);
    const recent = (c.recent || []).slice(0, 6);
    const stats = c.stats;

    view.innerHTML = `
      <section class="dash-hero">
        <div class="hero-copy">
          <span class="hero-eyebrow">${icon('sparkles')} ${todayFmt.format(new Date())}</span>
          <h1>${greeting()} <span class="wave">👋</span></h1>
          <p class="hero-sub">امروز چی می‌خوای یاد بگیری؟ پایه‌ات رو انتخاب کن، بین درس‌ها بگرد و جزوه یا نمونه‌سوال مورد نظرت رو دانلود کن.</p>
          <div class="hero-actions">
            <a class="btn btn-white" href="#/search">${icon('search')} جستجوی فایل</a>
            <button class="btn btn-ghost" data-action="scroll-grades">${icon('graduation')} انتخاب پایه</button>
          </div>
          <div class="hero-chips">
            <span>${icon('check')} ${num(stats.items)} فایل در دسترس</span>
            <span>${icon('check')} ${num(stats.subjects)} درس</span>
            <span>${icon('check')} ${num(stats.grades)} پایه تحصیلی</span>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="hero-orbit orbit-1">${icon('book')}</div>
          <div class="hero-doc doc-1"><div class="hd-lines"><i></i><i></i><i></i><i></i></div><span class="hd-badge">PDF</span></div>
          <div class="hero-doc doc-2"><div class="hd-lines"><i></i><i></i><i></i><i></i><i></i></div><span class="hd-badge">PDF</span></div>
          <div class="hero-doc doc-3"><div class="hd-lines"><i></i><i></i><i></i></div><span class="hd-badge">PDF</span></div>
          <div class="hero-orbit orbit-2">${icon('sparkles')}</div>
        </div>
      </section>

      <section class="stat-grid" aria-label="آمار درس‌خانه">
        ${statCard('file', stats.items, 'فایل منتشرشده', '#6d5efc')}
        ${statCard('download', stats.downloads, 'بار دانلود', '#0ea5a0')}
        ${statCard('book', stats.subjects, 'درس فعال', '#f59e0b')}
        ${statCard('folder', stats.types, 'دسته محتوا', '#ec4899')}
      </section>

      <section class="section" id="grades">
        ${sectionHead('پایه تحصیلی‌ات را انتخاب کن', 'مسیر را از همین‌جا شروع کن؛ هر پایه، درس‌ها و فایل‌های مخصوص خودش را دارد.', 'graduation')}
        <div class="grade-grid">
          ${grades.map((grade, index) => gradeCard(grade, index)).join('')}
        </div>
      </section>

      <section class="section">
        ${sectionHead('تازه‌ترین فایل‌ها', 'آخرین جزوه‌ها و نمونه‌سوال‌هایی که به درس‌خانه اضافه شده‌اند.', 'sparkles', '#/search', 'مشاهده همه فایل‌ها')}
        ${
          recent.length
            ? `<div class="file-grid">${recent.map((item) => fileCard(item)).join('')}</div>`
            : emptyState({ iconName: 'file', title: 'هنوز فایلی اضافه نشده', text: 'مدیر سایت می‌تواند از پنل مدیریت اولین فایل را اضافه کند.', action: `<a class="btn btn-primary" href="#/search">${icon('search')} جستجوی فایل‌ها</a>` })
        }
      </section>

      <section class="section">
        ${sectionHead('درس‌های پرطرفدار', 'روی هر درس بزن تا پایه‌ات را انتخاب کنی و فایل‌هایش را ببینی.', 'layers')}
        <div class="chip-row">
          ${subjects
            .map(
              (subject) =>
                `<button type="button" class="chip" data-action="subject-picker" data-id="${esc(subject.id)}"><span>${esc(subject.icon)}</span>${esc(subject.title)}<span class="badge">${num(subject.itemCount)} فایل</span></button>`
            )
            .join('')}
        </div>
      </section>`;
  }

  /* ==========================================================================
     Grade page
     ========================================================================== */
  async function renderGrade(view, gradeId, seq) {
    const c = state.catalog;
    if (!c) throw new Error('اطلاعات سایت بارگذاری نشد.');
    const grade = c.grades.find((g) => g.id === gradeId);
    if (!grade) {
      view.innerHTML = notFoundView('این پایه');
      return;
    }
    const subjects = c.subjects.filter((s) => Array.isArray(s.gradeIds) && s.gradeIds.includes(gradeId));
    const recent = await api(`/items?gradeId=${encodeURIComponent(gradeId)}&pageSize=6&sort=newest`);
    if (seq !== state.routeSeq) return;

    document.title = `${grade.title} | درس‌خانه`;
    view.innerHTML = `
      ${breadcrumb([{ label: grade.title, href: `#/grade/${grade.id}` }])}
      <section class="grade-banner" data-num="${esc(grade.numeral)}" style="--c1:${esc(grade.color1)};--c2:${esc(grade.color2)}">
        <span class="grade-banner-icon">${icon('graduation')}</span>
        <div class="grade-banner-copy">
          <h1>${esc(grade.title)}</h1>
          <p>${esc(grade.description || 'درس‌ها و فایل‌های این پایه را مرور کن.')}</p>
          <div class="grade-banner-stats">
            <div><b>${num(grade.subjectCount)}</b><small>درس</small></div>
            <div><b>${num(grade.itemCount)}</b><small>فایل</small></div>
            <div><b>${num(subjects.filter((s) => (c.counts.byGradeSubject[`${grade.id}|${s.id}`] || 0) > 0).length)}</b><small>درس دارای فایل</small></div>
          </div>
        </div>
      </section>

      <section class="section">
        ${sectionHead('درس‌های این پایه', 'یک درس را انتخاب کن تا نمونه‌سوال‌ها و جزوه‌هایش را ببینی.', 'book')}
        ${
          subjects.length
            ? `<div class="subject-grid">${subjects
                .map((subject, index) => subjectCard(subject, grade.id, c.counts.byGradeSubject[`${grade.id}|${subject.id}`] || 0, index))
                .join('')}</div>`
            : emptyState({ iconName: 'book', title: 'درسی برای این پایه ثبت نشده', text: 'مدیر سایت می‌تواند از پنل مدیریت درس‌های جدید اضافه کند.' })
        }
      </section>

      ${
        recent.items.length
          ? `<section class="section">
              ${sectionHead('تازه‌ترین فایل‌های این پایه', 'آخرین فایل‌هایی که برای این پایه منتشر شده‌اند.', 'sparkles', `#/search?grade=${encodeURIComponent(grade.id)}`, 'همه فایل‌های این پایه')}
              <div class="file-grid">${recent.items.map((item) => fileCard(item)).join('')}</div>
            </section>`
          : ''
      }`;
  }

  /* ==========================================================================
     Subject page
     ========================================================================== */
  async function renderSubject(view, gradeId, subjectId, seq) {
    const c = state.catalog;
    if (!c) throw new Error('اطلاعات سایت بارگذاری نشد.');
    const grade = c.grades.find((g) => g.id === gradeId);
    const subject = c.subjects.find((s) => s.id === subjectId && Array.isArray(s.gradeIds) && s.gradeIds.includes(gradeId));
    if (!grade || !subject) {
      view.innerHTML = notFoundView('این درس');
      return;
    }
    const recent = await api(`/items?gradeId=${encodeURIComponent(gradeId)}&subjectId=${encodeURIComponent(subjectId)}&pageSize=6&sort=newest`);
    if (seq !== state.routeSeq) return;

    const types = c.types.map((type) => ({
      ...type,
      count: c.counts.byGradeSubjectType[`${grade.id}|${subject.id}|${type.id}`] || 0,
    }));
    const total = c.counts.byGradeSubject[`${grade.id}|${subject.id}`] || 0;

    document.title = `${subject.title} · ${grade.title} | درس‌خانه`;
    view.innerHTML = `
      ${breadcrumb([
        { label: grade.title, href: `#/grade/${grade.id}` },
        { label: subject.title, href: subjectPickerHref(grade.id, subject.id) },
      ])}
      <div class="page-head">
        <div class="subject-banner">
          <span class="subject-banner-icon">${esc(subject.icon)}</span>
          <div>
            <h1>${esc(subject.title)}</h1>
            <p>${esc(grade.title)} · ${num(total)} فایل آماده · ${num(types.length)} دسته محتوا</p>
          </div>
        </div>
      </div>

      <section class="section mt-0">
        ${sectionHead('دنبال چه چیزی هستی؟', 'نوع محتوا را انتخاب کن.', 'layers')}
        <div class="type-grid">
          ${types.map((type) => typeCard(type, grade.id, subject.id, type.count)).join('')}
        </div>
      </section>

      ${
        recent.items.length
          ? `<section class="section">
              ${sectionHead('آخرین فایل‌های این درس', 'تازه‌ترین جزوه‌ها و نمونه‌سوال‌های این درس.', 'sparkles')}
              <div class="file-grid">${recent.items.map((item) => fileCard(item)).join('')}</div>
            </section>`
          : ''
      }`;
  }

  /* ==========================================================================
     Category file list
     ========================================================================== */
  async function renderList(view, gradeId, subjectId, typeId, seq) {
    const c = state.catalog;
    if (!c) throw new Error('اطلاعات سایت بارگذاری نشد.');
    const grade = c.grades.find((g) => g.id === gradeId);
    const subject = c.subjects.find((s) => s.id === subjectId && Array.isArray(s.gradeIds) && s.gradeIds.includes(gradeId));
    const type = c.types.find((t) => t.id === typeId);
    if (!grade || !subject || !type) {
      view.innerHTML = notFoundView('این دسته');
      return;
    }
    document.title = `${type.title} ${subject.title} ${grade.short} | درس‌خانه`;

    view.innerHTML = `
      ${breadcrumb([
        { label: grade.title, href: `#/grade/${grade.id}` },
        { label: subject.title, href: subjectPickerHref(grade.id, subject.id) },
        { label: type.title, href: listHref(grade.id, subject.id, type.id) },
      ])}
      <div class="page-head">
        <div>
          <h1>${esc(type.icon)} ${esc(type.title)} ${esc(subject.title)}</h1>
          <p>${esc(grade.title)} · ${esc(type.description || 'فایل‌های این دسته را مرور کن.')}</p>
        </div>
      </div>

      <div class="toolbar">
        <div class="input-wrap">
          ${icon('search', 'input-icon')}
          <input class="input has-icon" id="list-q" type="search" placeholder="جستجو در این دسته…" aria-label="جستجو در این دسته">
        </div>
        <div class="select-wrap">
          <select class="select" id="list-sort" aria-label="ترتیب نمایش">
            <option value="newest">جدیدترین</option>
            <option value="downloads">پردانلودترین</option>
            <option value="title">الفبایی</option>
            <option value="oldest">قدیمی‌ترین</option>
          </select>
          ${icon('chevron-down')}
        </div>
        <span class="toolbar-count" id="list-count"></span>
      </div>

      <div id="list-body">${loaderHtml()}</div>`;

    const body = view.querySelector('#list-body');
    const countEl = view.querySelector('#list-count');
    const qInput = view.querySelector('#list-q');
    const sortSelect = view.querySelector('#list-sort');
    let q = '';
    let sort = 'newest';
    let page = 1;
    let pages = 1;
    let reqSeq = 0;

    async function load(reset) {
      const my = ++reqSeq;
      if (reset) body.innerHTML = loaderHtml();
      try {
        const params = new URLSearchParams({
          gradeId: grade.id,
          subjectId: subject.id,
          typeId: type.id,
          page: String(page),
          pageSize: '12',
          sort,
        });
        if (q) params.set('q', q);
        const data = await api(`/items?${params.toString()}`);
        if (my !== reqSeq || seq !== state.routeSeq) return;
        countEl.textContent = `${num(data.total)} فایل`;
        if (reset) {
          body.innerHTML = data.items.length
            ? `<div class="file-grid" id="list-grid">${data.items.map((item) => fileCard(item)).join('')}</div>
               ${data.pages > 1 ? `<div class="load-more"><button type="button" class="btn btn-ghost" id="load-more-btn">${icon('plus')} نمایش فایل‌های بیشتر</button></div>` : ''}`
            : emptyState({
                iconName: 'folder',
                title: 'هنوز فایلی در این دسته نیست',
                text: 'به‌زودی فایل‌های این دسته از طرف مدیر سایت اضافه می‌شوند.',
              });
          bindLoadMore();
        } else {
          const grid = body.querySelector('#list-grid');
          if (grid) grid.insertAdjacentHTML('beforeend', data.items.map((item) => fileCard(item)).join(''));
          if (page >= data.pages) {
            const more = body.querySelector('.load-more');
            if (more) more.remove();
          }
        }
        pages = data.pages;
      } catch (err) {
        if (my !== reqSeq) return;
        body.innerHTML = errorView(err);
      }
    }

    function bindLoadMore() {
      const btn = body.querySelector('#load-more-btn');
      if (!btn) return;
      btn.addEventListener('click', () => {
        if (page >= pages) return;
        page += 1;
        load(false);
      });
    }

    let debounce;
    qInput.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        q = qInput.value.trim();
        page = 1;
        load(true);
      }, 350);
    });
    sortSelect.addEventListener('change', () => {
      sort = sortSelect.value;
      page = 1;
      load(true);
    });

    await load(true);
  }

  /* ==========================================================================
     Search
     ========================================================================== */
  async function renderSearch(view, seq) {
    document.title = 'جستجو | درس‌خانه';
    const c = state.catalog;
    if (!c) throw new Error('اطلاعات سایت بارگذاری نشد.');
    const query = parseHash().query;
    let q = (query.get('q') || '').slice(0, 100);
    let gradeId = query.get('grade') || '';
    let subjectId = query.get('subject') || '';
    let typeId = query.get('type') || '';
    let sort = query.get('sort') || 'newest';
    if (!c.grades.some((g) => g.id === gradeId)) gradeId = '';
    if (!c.types.some((t) => t.id === typeId)) typeId = '';
    if (!c.subjects.some((s) => s.id === subjectId && (!gradeId || s.gradeIds.includes(gradeId)))) subjectId = '';
    if (!['newest', 'downloads', 'title', 'oldest'].includes(sort)) sort = 'newest';

    const subjectOptions = (selected, gid) =>
      c.subjects
        .filter((s) => !gid || s.gradeIds.includes(gid))
        .map((s) => `<option value="${esc(s.id)}" ${s.id === selected ? 'selected' : ''}>${esc(s.icon)} ${esc(s.title)}</option>`)
        .join('');

    view.innerHTML = `
      ${breadcrumb([{ label: 'جستجو', href: '#/search' }])}
      <div class="search-panel">
        <h1>جستجو در درس‌خانه</h1>
        <p>بین ${num(c.stats.items)} فایل، ${num(c.stats.subjects)} درس و ${num(c.stats.grades)} پایه بگرد و چیزی که می‌خواهی را پیدا کن.</p>
        <div class="input-wrap search-big">
          ${icon('search', 'input-icon')}
          <input class="input has-icon" id="search-q" type="search" placeholder="نام فایل، درس، دبیر یا موضوع…" value="${esc(q)}" aria-label="جستجو">
        </div>
        <div class="search-filters">
          <div class="select-wrap">
            <select class="select" id="search-grade" aria-label="پایه تحصیلی">
              <option value="">همه پایه‌ها</option>
              ${c.grades.map((g) => `<option value="${esc(g.id)}" ${g.id === gradeId ? 'selected' : ''}>${esc(g.title)}</option>`).join('')}
            </select>
            ${icon('chevron-down')}
          </div>
          <div class="select-wrap">
            <select class="select" id="search-subject" aria-label="درس">
              <option value="">همه درس‌ها</option>
              ${subjectOptions(subjectId, gradeId)}
            </select>
            ${icon('chevron-down')}
          </div>
          <div class="select-wrap">
            <select class="select" id="search-type" aria-label="نوع محتوا">
              <option value="">همه انواع</option>
              ${c.types.map((t) => `<option value="${esc(t.id)}" ${t.id === typeId ? 'selected' : ''}>${esc(t.icon)} ${esc(t.title)}</option>`).join('')}
            </select>
            ${icon('chevron-down')}
          </div>
          <div class="select-wrap">
            <select class="select" id="search-sort" aria-label="ترتیب">
              <option value="newest" ${sort === 'newest' ? 'selected' : ''}>جدیدترین</option>
              <option value="downloads" ${sort === 'downloads' ? 'selected' : ''}>پردانلودترین</option>
              <option value="title" ${sort === 'title' ? 'selected' : ''}>الفبایی</option>
              <option value="oldest" ${sort === 'oldest' ? 'selected' : ''}>قدیمی‌ترین</option>
            </select>
            ${icon('chevron-down')}
          </div>
        </div>
        <div class="chip-row">
          ${[...c.subjects]
            .sort((a, b) => b.itemCount - a.itemCount)
            .slice(0, 7)
            .map((s) => `<a class="chip" href="#/search?q=${encodeURIComponent(s.title)}"><span>${esc(s.icon)}</span>${esc(s.title)}</a>`)
            .join('')}
        </div>
      </div>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">${icon('layers')} نتایج جستجو</h2>
            <p class="section-sub" id="search-count">در حال جستجو…</p>
          </div>
          <button type="button" class="btn-link" id="clear-filters">پاک کردن فیلترها</button>
        </div>
        <div id="search-results">${loaderHtml()}</div>
      </section>`;

    const qInput = view.querySelector('#search-q');
    const gradeSelect = view.querySelector('#search-grade');
    const subjectSelect = view.querySelector('#search-subject');
    const typeSelect = view.querySelector('#search-type');
    const sortSelect = view.querySelector('#search-sort');
    const results = view.querySelector('#search-results');
    const countEl = view.querySelector('#search-count');
    const clearBtn = view.querySelector('#clear-filters');
    let page = 1;
    let pages = 1;
    let reqSeq = 0;

    function refreshSubjectOptions() {
      subjectSelect.innerHTML = `<option value="">همه درس‌ها</option>${subjectOptions(subjectId, gradeId)}`;
      if (subjectId && !subjectSelect.value) {
        subjectId = '';
        subjectSelect.value = '';
      }
    }

    async function apply(reset = true) {
      const my = ++reqSeq;
      if (reset) {
        page = 1;
        results.innerHTML = loaderHtml();
      }
      try {
        const params = new URLSearchParams({ page: String(page), pageSize: '12', sort });
        if (q) params.set('q', q);
        if (gradeId) params.set('gradeId', gradeId);
        if (subjectId) params.set('subjectId', subjectId);
        if (typeId) params.set('typeId', typeId);
        const data = await api(`/items?${params.toString()}`);
        if (my !== reqSeq || seq !== state.routeSeq) return;
        pages = data.pages;
        countEl.textContent = data.total ? `${num(data.total)} فایل پیدا شد` : 'نتیجه‌ای پیدا نشد';
        if (reset) {
          results.innerHTML = data.items.length
            ? `<div class="file-grid" id="search-grid">${data.items.map((item) => fileCard(item)).join('')}</div>
               ${data.pages > 1 ? `<div class="load-more"><button type="button" class="btn btn-ghost" id="search-more">${icon('plus')} نمایش نتایج بیشتر</button></div>` : ''}`
            : emptyState({
                iconName: 'search',
                title: 'چیزی پیدا نشد',
                text: 'عبارت دیگری را امتحان کن یا فیلترها را پاک کن.',
                action: `<button class="btn btn-soft" id="empty-clear">${icon('close')} پاک کردن فیلترها</button>`,
              });
          const emptyClear = results.querySelector('#empty-clear');
          if (emptyClear) emptyClear.addEventListener('click', clearFilters);
          bindMore();
        } else {
          const grid = results.querySelector('#search-grid');
          if (grid) grid.insertAdjacentHTML('beforeend', data.items.map((item) => fileCard(item)).join(''));
          if (page >= data.pages) {
            const more = results.querySelector('.load-more');
            if (more) more.remove();
          }
        }
      } catch (err) {
        if (my !== reqSeq) return;
        results.innerHTML = errorView(err);
      }
    }

    function bindMore() {
      const btn = results.querySelector('#search-more');
      if (!btn) return;
      btn.addEventListener('click', () => {
        if (page >= pages) return;
        page += 1;
        apply(false);
      });
    }

    function clearFilters() {
      q = '';
      gradeId = '';
      subjectId = '';
      typeId = '';
      sort = 'newest';
      qInput.value = '';
      gradeSelect.value = '';
      typeSelect.value = '';
      sortSelect.value = 'newest';
      refreshSubjectOptions();
      apply(true);
    }

    let debounce;
    qInput.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        q = qInput.value.trim();
        apply(true);
      }, 350);
    });
    gradeSelect.addEventListener('change', () => {
      gradeId = gradeSelect.value;
      subjectId = '';
      refreshSubjectOptions();
      apply(true);
    });
    subjectSelect.addEventListener('change', () => {
      subjectId = subjectSelect.value;
      apply(true);
    });
    typeSelect.addEventListener('change', () => {
      typeId = typeSelect.value;
      apply(true);
    });
    sortSelect.addEventListener('change', () => {
      sort = sortSelect.value;
      apply(true);
    });
    clearBtn.addEventListener('click', clearFilters);

    await apply(true);
    if (!q) setTimeout(() => qInput.focus({ preventScroll: true }), 80);
  }

  /* ==========================================================================
     Subject picker modal
     ========================================================================== */
  function openSubjectPicker(subjectId) {
    const c = state.catalog;
    if (!c) return;
    const subject = c.subjects.find((s) => s.id === subjectId);
    if (!subject) return;
    const grades = c.grades.filter((g) => subject.gradeIds.includes(g.id));
    const modal = openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${esc(subject.icon)}</div>
        <div>
          <div class="modal-title">${esc(subject.title)} برای کدام پایه؟</div>
          <div class="modal-sub">پایه‌ات را انتخاب کن تا فایل‌های این درس را ببینی.</div>
        </div>
        <button type="button" class="modal-close" data-action="close-modal" aria-label="بستن">${icon('close')}</button>
      </div>
      <div class="modal-body">
        <div class="picker-list">
          ${grades
            .map(
              (grade) => `<a class="picker-row" href="${subjectPickerHref(grade.id, subject.id)}" style="--c1:${esc(grade.color1)};--c2:${esc(grade.color2)}">
                <span class="picker-num">${esc(grade.numeral)}</span>
                <span class="picker-info"><b>${esc(grade.title)}</b><small>${num(c.counts.byGradeSubject[`${grade.id}|${subject.id}`] || 0)} فایل ${esc(subject.title)}</small></span>
                ${icon('chevron-left')}
              </a>`
            )
            .join('')}
        </div>
      </div>`,
      { size: 'modal-sm' }
    );
    modal.el.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => modal.close()));
  }

  /* ==========================================================================
     Modals
     ========================================================================== */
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

  async function openPreview(id) {
    if (!id) return;
    let item;
    try {
      const data = await api(`/items/${encodeURIComponent(id)}`);
      item = data.item;
    } catch (err) {
      toast(err.message || 'فایل پیدا نشد.', 'error');
      return;
    }
    const meta = [
      `<span class="badge brand">${esc(item.grade.title)}</span>`,
      `<span class="badge">${esc(item.subject.icon)} ${esc(item.subject.title)}</span>`,
      `<span class="badge">${esc(item.type.icon)} ${esc(item.type.title)}</span>`,
      item.teacher ? `<span class="badge">${icon('user')} ${esc(item.teacher)}</span>` : '',
      item.year ? `<span class="badge">${icon('clock')} ${esc(item.year)}</span>` : '',
      `<span class="badge" data-download-count="${esc(item.id)}">${icon('download')} ${num(item.downloads)} دانلود</span>`,
      `<span class="badge">${formatSize(item.size)}</span>`,
    ]
      .filter(Boolean)
      .join('');

    openModal(
      `<div class="modal-head">
        <div class="modal-head-icon">${esc(item.type.icon)}</div>
        <div>
          <div class="modal-title">${esc(item.title)}</div>
          <div class="modal-sub">${esc(item.uploader.name)} · ${formatDate(item.createdAt)} · ${esc(item.fileName)}</div>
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
        <a class="btn btn-primary" href="/api/items/${encodeURIComponent(item.id)}/file?download=1" download data-download data-download-id="${esc(item.id)}">${icon('download')} دانلود فایل</a>
        <a class="btn btn-ghost" href="/api/items/${encodeURIComponent(item.id)}/file" target="_blank" rel="noopener">${icon('external')} باز کردن در تب جدید</a>
      </div>`,
      { size: 'modal-xl' }
    );
  }

  async function refreshDownloadCount(id) {
    if (!id) return;
    try {
      const data = await api(`/items/${encodeURIComponent(id)}`);
      const count = Number(data.item && data.item.downloads) || 0;
      document.querySelectorAll('.file-card').forEach((card) => {
        if (card.dataset.itemId !== id) return;
        const dl = card.querySelector('.dl');
        if (dl) dl.innerHTML = `${icon('download')} ${num(count)}`;
      });
      document.querySelectorAll('[data-download-count]').forEach((el) => {
        if (el.dataset.downloadCount === id) el.innerHTML = `${icon('download')} ${num(count)} دانلود`;
      });
    } catch {
      /* ignore */
    }
  }

  /* ==========================================================================
     Global events & boot
     ========================================================================== */
  function bindGlobal() {
    document.addEventListener('click', (event) => {
      const actionEl = event.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      if (action === 'theme') {
        toggleTheme();
      } else if (action === 'close-modal') {
        closeTopModal();
      } else if (action === 'preview') {
        event.preventDefault();
        event.stopPropagation();
        openPreview(actionEl.dataset.id);
      } else if (action === 'subject-picker') {
        openSubjectPicker(actionEl.dataset.id);
      } else if (action === 'scroll-grades') {
        const target = document.getElementById('grades');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (action === 'retry') {
        route();
      } else if (action === 'toggle-password') {
        const input = document.getElementById(actionEl.dataset.target || '');
        if (input) {
          const show = input.type === 'password';
          input.type = show ? 'text' : 'password';
          actionEl.innerHTML = icon(show ? 'eye-off' : 'eye');
          actionEl.setAttribute('aria-label', show ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور');
        }
      } else if (action === 'toggle-user-menu') {
        const menu = actionEl.closest('.user-menu');
        if (menu) {
          const open = !menu.classList.contains('open');
          document.querySelectorAll('.user-menu.open').forEach((el) => {
            el.classList.remove('open');
            const chip = el.querySelector('[data-action="toggle-user-menu"]');
            if (chip) chip.setAttribute('aria-expanded', 'false');
          });
          menu.classList.toggle('open', open);
          actionEl.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
      } else if (action === 'logout') {
        logout();
      }
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.user-menu')) {
        document.querySelectorAll('.user-menu.open').forEach((el) => {
          el.classList.remove('open');
          const chip = el.querySelector('[data-action="toggle-user-menu"]');
          if (chip) chip.setAttribute('aria-expanded', 'false');
        });
      }
    });

    document.addEventListener('submit', (event) => {
      if (event.target && event.target.id === 'site-login-form') {
        event.preventDefault();
        submitSiteLogin(event.target);
      }
    });

    document.addEventListener('click', (event) => {
      const card = event.target.closest('.file-card');
      if (card && !event.target.closest('a,button,[data-action]')) {
        openPreview(card.dataset.itemId);
      }
    });

    document.addEventListener('click', (event) => {
      const download = event.target.closest('[data-download]');
      if (!download) return;
      toast('دانلود فایل آغاز شد…', 'info');
      const card = download.closest('.file-card');
      const id = download.dataset.downloadId || (card ? card.dataset.itemId : '');
      if (id) setTimeout(() => refreshDownloadCount(id), 1400);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modalStack.length) closeTopModal();
    });

    window.addEventListener('hashchange', () => {
      closeAllModals();
      route();
    });
  }

  async function init() {
    bindGlobal();
    let notice = '';
    try {
      const data = await api('/me');
      state.user = data.user || null;
      if (!state.user && data.expired) {
        notice = 'مدت اشتراک حساب شما به پایان رسیده است. برای تمدید با مدیر سایت تماس بگیرید.';
      } else if (!state.user && data.banned) {
        notice = 'حساب شما توسط مدیر سایت مسدود شده است.';
      }
    } catch {
      state.user = null;
    }
    if (!state.user) {
      await renderLoginView(notice);
      return;
    }
    try {
      await refreshCatalog();
    } catch (err) {
      if (err && (err.status === 401 || err.status === 403)) {
        await handleAuthLoss(err.message || '');
        return;
      }
      throw err;
    }
    renderShell();
    if (!location.hash) history.replaceState(null, '', '#/');
    await route();
  }

  init();
})();
