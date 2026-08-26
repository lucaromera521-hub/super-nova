# SuperNova V1 Test Matrix

`PASS` means executed with evidence. `NOT VERIFIED` means the required external runtime or fixture was unavailable. It is not treated as a pass.

| Area | Test | Result | Evidence |
| --- | --- | --- | --- |
| Code | Frontend module syntax | PASS | `node --check assets/js/app.js` |
| Code | Apps Script syntax | PASS | `Get-Content apps-script/Code.gs -Raw \| node --check` |
| Code | HTML local asset graph | PASS | PowerShell route/asset smoke check, 12 pages |
| Security | Static secret scan | PASS | `npm test` |
| Auth | Register / duplicate / login / logout | NOT VERIFIED | Published endpoint reachable, but unauthenticated `colleges.list` returns `UNAUTHORIZED`; valid registration IDs cannot be discovered |
| Auth | Recovery visibility, mismatch, weak password, reuse | NOT VERIFIED | Requires deployed Apps Script endpoint and QA sheet |
| Sessions | Expired, invalid, revoked, old token rejection | NOT VERIFIED | Requires deployed Apps Script endpoint and controllable clock/fixtures |
| RBAC | Student, moderator, admin, super admin negative matrix | NOT VERIFIED | Requires seeded role and permission fixtures |
| Scope | Wrong college, year, subject, manipulated IDs | NOT VERIFIED | Requires deployed API with seeded colleges/years/subjects |
| Content | YouTube/PDF/announcement CRUD and soft delete | NOT VERIFIED | Requires YouTube/Drive test fixtures |
| Student | Search authorization, favorites, progress, announcements | NOT VERIFIED | Requires deployed API and QA accounts |
| Platform | Maintenance, flags, audit, health, export | NOT VERIFIED | Requires super-admin QA account and test spreadsheet |
| UI | Mobile/desktop, Arabic/English, light/dark | NOT VERIFIED | Browser automation/runtime not configured in this workspace |
| Live API | GET health and action envelope | PASS | Official endpoint GET returned API version JSON; direct `colleges.list` POST returned expected error envelope with CORS `*` |
| Live API | Authenticated CRUD and role matrix | NOT VERIFIED | Requires seeded QA users and data |

The project must not be called Production Ready until the NOT VERIFIED rows have evidence from a non-production deployment and responsive browser run.
