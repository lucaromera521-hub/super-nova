# Google Sheets Schema

Every sheet uses the first row as a stable header. IDs are generated UUID-like values and never derived only from names.

| Sheet | Required columns |
| --- | --- |
| Users | id, fullName, displayName, phone, passwordHash, passwordSalt, role, collegeId, yearId, language, status, recoveryHash, recoveryExpiresAt, recoveryUsedAt, createdAt, updatedAt |
| Sessions | id, userId, tokenHash, deviceLabel, createdAt, expiresAt, lastSeenAt, revokedAt |
| Colleges | id, nameEn, nameAr, status, createdAt, updatedAt |
| Years | id, collegeId, nameEn, nameAr, orderIndex, status |
| Subjects | id, collegeId, yearId, nameEn, nameAr, descriptionEn, descriptionAr, status, createdBy, createdAt, updatedAt |
| YouTube | id, subjectId, title, description, youtubeUrl, youtubeVideoId, youtubeItemType, status, createdBy, createdAt, updatedAt, deletedAt |
| PDFs | id, subjectId, title, description, driveFileId, driveUrl, driveItemType, status, createdBy, createdAt, updatedAt, deletedAt |
| Announcements | id, scopeType, collegeId, yearId, subjectId, title, body, status, createdBy, createdAt, updatedAt |
| Roles | id, key, labelEn, labelAr |
| Permissions | id, key, labelEn, labelAr |
| RolePermissions | id, roleId, permissionId, enabled |
| UserPermissions | id, userId, permissionId, enabled |
| Favorites | id, userId, contentType, contentId, createdAt |
| Progress | id, userId, contentType, contentId, lastOpenedAt, progressPercent |
| AuditLogs | id, actorId, action, targetType, targetId, timestamp, result, metadata |
| Settings | id, key, value, updatedBy, updatedAt |
| FeatureFlags | id, key, enabled, updatedBy, updatedAt |

Passwords, password hashes, recovery secrets, and session token hashes are never returned by API handlers or included in exports. Exports omit secret columns entirely.
