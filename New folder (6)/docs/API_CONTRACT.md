# API Contract

All requests use `POST` to the Apps Script web app with JSON `{ action, payload, sessionToken }`. `doPost` dispatches to domain handlers. `sessionToken` is omitted for public auth actions.

## Public actions

- `auth.register`: fullName, phone, password, confirmPassword, collegeId, yearId. Registration rejects duplicate normalized names (`NAME_EXISTS`) and phones (`PHONE_EXISTS`). Passwords may be reused by different accounts. Returns a reusable recovery key and session token; the UI displays the key for 20 seconds only.
- `auth.login`: phone, password. Returns a session token and safe user profile.
- `auth.recover`: phone, recoveryCode, newPassword, confirmPassword. The recovery key remains reusable; all previous sessions are revoked after a successful reset.

## Protected actions

- `auth.me`, `auth.logout`, `auth.sessions.revoke`
- `colleges.list`, `years.list`, `subjects.list`, `subjects.get`
- `content.list`, `content.get`, `content.create`, `content.update`, `content.archive`
- `announcements.list`, `favorites.list`, `favorites.toggle`, `progress.record`, `search.query`
- `admin.users.list`, `admin.users.update`, `admin.permissions.assign`
- `admin.colleges.create`, `admin.colleges.delete`, `admin.years.create`, `admin.subjects.create`
- `admin.audit.list`, `admin.health.check`, `admin.settings.update`, `admin.flags.update`, `admin.export`

`admin.colleges.delete` is restricted to a Super Admin session; `college_computers` and `college_health` are protected. The server rejects unknown actions, malformed IDs, expired/revoked sessions, suspended users, invalid role/permission values, out-of-scope college/year/subject IDs, and unauthorized writes. Technical exceptions are logged privately and converted to `INTERNAL_ERROR`.

Content responses include `driveItemType` (`file` or `folder`) for PDF records and `youtubeItemType` (`video` or `playlist`) for YouTube records. Missing type values preserve backward compatibility as `file` and `video`. Folder PDF records are expanded server-side into their accessible PDF files before `content.list` returns them; playlist responses include a derived `youtubePlaylistId` without using it as `youtubeVideoId`.

Safe user responses never include password hashes, legacy fingerprints, recovery secrets, or session token hashes. The legacy `Users.language` column is retained for Sheets compatibility but is not used by the English-only application.
