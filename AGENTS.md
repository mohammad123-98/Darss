# AGENTS.md

## Project

درس‌خانه — a Persian/RTL PDF sharing site (جزوه و نمونه سوال) with a separate admin panel.
Dependency-free Node.js (>=18) server, JSON storage, and vanilla-JS SPAs. No build step.

## Run and verify

- Start: `npm start` or `node server.js` → http://localhost:3000
- Admin: http://localhost:3000/admin — seeded credentials `admin` / `admin1234`
- Health check: `curl http://localhost:3000/api/health`
- Syntax check: `node --check public/js/app.js && node --check public/js/admin.js`
- There is no lint, typecheck, test suite, or bundler.
- Demo PDFs: `node scripts/make-demo-pdfs.js` (requires Chrome/Chromium; override with `CHROME_BIN`).

Environment overrides: `PORT`, `HOST`, `DATA_DIR`, `UPLOAD_DIR`.

## Layout

- `server.js` — static file serving, `/admin` → `admin.html`, CSP/security headers, API dispatch.
- `lib/api.js` — public/auth/me/catalog/items routes, including admin dispatch.
- `lib/admin-api.js` — overview, users, grades, subjects, types, admin item listing.
- `lib/store.js` — JSON DB load/save, one-time seeding, sessions, `DATA_DIR` / `UPLOAD_DIR`.
- `lib/items.js` — item view mapping, filtering/search/sort, counts.
- `lib/security.js` — scrypt hashes, AES-256-GCM encrypted recoverable passwords, tokens.
- `lib/http.js` — `ApiError`, JSON/cookie/session helpers, input validation.
- `public/index.html` + `public/js/app.js` — public SPA (login required to browse/download).
- `public/admin.html` + `public/js/admin.js` — admin SPA.
- `public/css/styles.css` — shared tokens/components; `public/css/admin.css` — admin-only styles.
- `data/db.json`, `data/secret.key` — live database and encryption key.
- `uploads/` — stored PDFs (`it_*.pdf`) plus seeded `demo-*.pdf`.

## Conventions and gotchas

- CSP is `script-src 'self'`: no inline `<script>` or inline event handlers. Put JS in external files.
- Public site requires login; there is no public registration. Accounts are created only from the admin panel.
- Two roles exist: `admin` (full access, never expires) and `user` (normal subscriber). Normal users have `subscriptionDays` + `expiresAt`; expired users cannot log in or keep sessions until renewed.
- Upload/edit/delete item endpoints require an admin session. Admin UI edits items through `PATCH /api/items/:id` and `DELETE /api/items/:id`.
- New accounts are created only via `POST /api/admin/users` with `role: 'admin'|'user'`; normal users also require `days` (1–3650). Role changes are rejected.
- Renew a normal user with `POST /api/admin/users/:id/subscription` (`{ days }`); it extends from `max(now, expiresAt)` and clears the disabled state.
- Escape every user-provided string with `esc()` before inserting into `innerHTML`.
- Deleting a grade/subject/type that still has items returns `409`; move or delete the items first.
- Seeding runs only when collections are empty; demo items are seeded once via `db.meta.demoSeeded`.
- Keep `data/secret.key` together with `data/db.json`. Losing the key breaks admin password reveal (logins still work via scrypt hashes).
- The admin shell is an RTL CSS grid. `.admin-sidebar-overlay` is a sibling grid child; it must stay `display:none` on desktop or it pushes the main column.
- Admin routes are hash-based: `#/overview`, `#/users`, `#/content`, `#/grades`, `#/subjects`, `#/types`.
- After catalog mutations, admin code calls `afterCatalogChange()` to refresh catalog, shell, and current route.
- User SPA also uses hash routing and custom modals/toasts; reuse the shared `.modal`, `.btn`, `.field`, `.badge`, and token patterns.
- PDF uploads are base64 JSON: max 20 MB file, 30 MB body, `%PDF-` magic required.
- Sessions use the HttpOnly `dk_session` cookie (30 days, max 8 per account).

## API quick reference

- Public (login required except health/stats): `GET /api/health`, `GET /api/public/stats`, `GET /api/catalog`, `GET /api/items`, `GET /api/items/:id`, `GET /api/items/:id/file?download=1`
- Auth: `POST /api/auth/login|logout`, `GET /api/me`
- Admin content: `POST /api/items`, `PATCH|DELETE /api/items/:id`
- Admin: `GET /api/admin/overview|users|items`, `POST /api/admin/users`, CRUD `/api/admin/grades|subjects|types`, `PATCH|DELETE /api/admin/users/:id`, `POST /api/admin/users/:id/password`, `POST /api/admin/users/:id/subscription`
- Login accepts active `admin` and `user` accounts; the admin UI posts `{ username, password, admin: true }`, which is rejected for normal users.
