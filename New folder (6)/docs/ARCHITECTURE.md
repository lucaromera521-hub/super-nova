# SuperNova V1 Architecture

## Boundaries

`HTML/CSS/JavaScript` provides presentation and optimistic UX only. `Google Apps Script` owns authentication, authorization, validation, data access, audit events, and feature flags. `Google Sheets` stores structured records with stable headers. `Google Drive` stores private PDF assets. `YouTube` hosts educational video playback.

The frontend communicates through a JSON API:

```json
{ "ok": true, "data": {} }
{ "ok": false, "error": { "code": "UNAUTHORIZED", "message": "Unauthorized" } }
```

## Request flow

1. The client sends an action and JSON payload to the Apps Script web app.
2. The API parses and validates the request.
3. Protected actions validate the session token, active user, role, permission, and resource scope.
4. The handler reads or writes the relevant sheet and appends an audit event for sensitive operations.
5. The API returns the stable envelope above and never returns secrets.

## Migration path

The browser only depends on the API contract and `request()` client. A future dedicated API can replace Apps Script without changing page-level modules if it preserves the contract.

## Risks

- Apps Script does not provide a modern password-hashing library; V1 uses a documented PBKDF2-like iterative SHA-256 construction with per-user salt and must be migrated to a dedicated auth service if threat volume grows.
- Apps Script web apps have execution quotas; reads are scoped and caching is intentionally limited to reference data.
- Google Drive permissions remain authoritative for PDF access. The API never exposes Drive credentials.
