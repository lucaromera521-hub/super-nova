# SuperNova V1

SuperNova is a mobile-first university learning platform. The frontend is static-hosting friendly and communicates with a Google Apps Script API backed by Google Sheets and Drive.

## Current foundation

- Static HTML pages with a shared Liquid Glass design system.
- English-only interface with a fixed LTR document direction.
- Persisted light/dark theme tokens.
- Centralized API client and deployment configuration.
- Auth, recovery, dashboard, and reusable page structure.

## Run locally

Because the frontend uses ES modules, serve the project through a static server rather than opening files directly. For example:

```powershell
npx serve .
```

Set the deployed Apps Script URL in `assets/js/config.js`, then load that file before `assets/js/app.js` on pages that need live API access.

## Architecture

The backend is a Google Apps Script web app. `apps-script/Code.gs` exposes a single JSON envelope contract and routes domain operations to small handlers. Google Sheets is the source of truth for structured data; Google Drive stores PDFs; YouTube remains the video host.

The backend must be deployed with access restricted to the intended audience and tested against a non-production spreadsheet before release.

## Security note

The UI is only a convenience layer. The Apps Script backend validates sessions, roles, permissions, and college/year/subject scope on every protected request. No password, hash, recovery code, or session token is returned in administrative data.
