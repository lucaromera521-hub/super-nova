# SuperNova V1 Production Audit

## 1. Architecture

Static HTML/CSS/JavaScript frontend with a centralized API client. Google Apps Script owns the API, authentication, authorization, validation, Sheets data access, audit events, feature flags, and health checks. Google Sheets stores structured records; Google Drive stores PDFs; YouTube hosts videos.

## 2. Files changed

Frontend pages are in the project root, `pages/`, and `admin/`. The canonical admin pages are `admin/super-admin-dashboard.html`, `admin/admin-dashboard.html`, and `admin/moderator-dashboard.html`; the previous duplicate dashboards and `pages/admin-placeholder.html` were removed after reference auditing. Shared styling and client behavior are in `assets/css/app.css`, `assets/css/shared-pages.css`, and `assets/js/app.js`. The official API URL is centralized in `assets/js/config.js`. The backend is `apps-script/Code.gs`. Contracts and schemas are in `docs/`.

## 3. Database schema

See `docs/SHEET_SCHEMA.md`. Secret columns are explicitly excluded from safe API responses and exports.

## 4. API endpoints

See `docs/API_CONTRACT.md`. Requests use `POST` with `{ action, payload, sessionToken }` and stable `{ ok, data }` or `{ ok, error }` envelopes.

## 5. Security model

Opaque hashed session tokens, expiration, revocation, per-user recovery hashes, one-use recovery, password complexity validation, iterative SHA-256 hashing with per-user salt plus script pepper, login/recovery rate limiting, scope checks, permission checks, audit events, and secret-safe responses.

## 6. RBAC model

Roles are `student`, `moderator`, `admin`, and `super_admin`. Super Admin is globally allowed. Other roles require role or explicit user permissions. College/year/subject scope is checked server-side for student reads and staff writes.

## 7. Test matrix

See `docs/TEST_MATRIX.md`.

## 8. Live test evidence

TEST | RESULT | EVIDENCE
--- | --- | ---
Frontend syntax | PASS | `node --check assets/js/app.js`
Apps Script syntax | PASS | stdin parser check via Node
Local route graph | PASS | 12 HTML pages and local asset references checked
Static security invariants | PASS | `npm test`
Direct API requests | NOT VERIFIED | No deployed Apps Script endpoint supplied
Live role tests | NOT VERIFIED | No QA spreadsheet/accounts supplied
Landing/auth browser smoke | PASS | Local Python server, landing at desktop and 390px mobile, login and admin guard; no console errors or failed requests
Official API GET health | PASS | Direct request returned `{"ok":true,"data":{"service":"SuperNova API","version":"v1"}}`
Official API action envelope | PASS | Direct `POST` to `colleges.list` returned the expected JSON envelope and CORS `*`
Official API registration metadata | NOT VERIFIED | Published endpoint returned `UNAUTHORIZED` for unauthenticated `colleges.list`, so registration cannot discover valid IDs before login
Role dashboard workspace | STATIC PASS | Each role has a distinct protected page; live counts and write forms use only routes declared in `Code.gs`
White-screen and auth initialization | PASS | Visible page state, bounded API requests, shared `auth.me` promise, fast registration redirect, and non-auth error states are covered by `app.js` and regression assertions
Performance live check | WARNING | Warm unauthenticated API POSTs completed in 1,333-2,852ms; one cold Apps Script GET measured 18,091ms. The client timeout is 5,000ms, so the deployed Apps Script redirect/cold-start must be investigated separately.
Full responsive UI matrix | NOT VERIFIED | Every admin/student route and Arabic/light-mode combination still needs browser evidence

## 9. Failed tests

The first local route smoke check found missing `forgot-password.html`, then missing planned student routes. Those routes were added and the checks passed. The first mobile browser check found horizontal overflow from the decorative orbit; mobile bounds were tightened and the same check passed. The original frontend used `/auth/login` and `/auth/register` paths instead of the Apps Script action envelope; `assets/js/app.js` now sends `{ action, payload, sessionToken }`. The published endpoint still protects `colleges.list`, which blocks registration metadata discovery. Node's direct `.gs` syntax invocation failed because Node does not recognize the extension; the same source passed when piped to stdin.

## 10. Fixes

Bound the frontend to the official Apps Script URL, replaced path-based requests with the deployed action contract, added registration college/year loading, recovery and language handling, wired student content/announcements/favorites/progress/search, rebuilt role-specific admin workspaces with live API data and supported write forms, removed duplicate dashboards, and strengthened staff-account and sensitive-permission authorization in `Code.gs`. No Firebase or legacy backend code was found in project source.

## 11. Regression tests

`npm test` verifies backend parseability, security guard presence, secret-safe frontend source, and schema documentation. The local asset smoke check verifies every HTML `href` and `src` points to an existing local file.

## 12. Deployment instructions

1. Deploy the current `apps-script/Code.gs` so `colleges.list` and `years.list` support the registration metadata flow, or provide a separate public metadata contract in the official deployment.
2. Configure `SUPERNOVA_SPREADSHEET_ID` and a strong random `SUPERNOVA_PEPPER` in Apps Script Script Properties. These values remain backend-only.
3. Seed roles, permissions, colleges, years, subjects, and QA accounts.
4. Serve the frontend as static files; `assets/js/config.js` already contains the official API URL.
5. Execute every NOT VERIFIED row in the matrix against the QA deployment.

## 13. Remaining risks

The published endpoint is not running the source change that makes registration metadata public. Apps Script quotas and its limited cryptographic primitives constrain high-scale authentication. Drive permissions, seeded role data, and live CRUD fixtures still require QA configuration.

## 14. Final verdict

NOT VERIFIED. The official endpoint is reachable and the frontend contract is corrected, but registration metadata is blocked by the currently deployed backend policy. Authenticated role/content CRUD, real registration, recovery, and full responsive/browser tests still require a QA account and deployment update. The original design was preserved.
