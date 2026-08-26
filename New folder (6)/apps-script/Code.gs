function listSubjects(payload, token) {
  const context = requireSession(token);
  const isStudent = context.user.role === 'student';
  const collegeId = String(isStudent ? context.user.collegeId : (payload.collegeId || context.user.collegeId) || '').trim();
  const yearId = String(isStudent ? context.user.yearId : (payload.yearId || context.user.yearId) || '').trim();
  const yearValue = isStudent ? (context.user.year || context.user.yearId) : (payload.year || payload.yearId || context.user.year || context.user.yearId);
  const userSpecialization = isSpecializationYear(yearValue) ? normalizeSpecializationForListing(isStudent ? context.user.specialization : payload.specialization || context.user.specialization) : null;
  
  if (!collegeId || !yearId) throw apiError('INCOMPLETE_PROFILE', 'Your account is missing college or academic year information.', 400);
  if (!isStudent) assertScope(context, collegeId, yearId, null);
  
  return activeRows('Subjects').filter(row => {
    // Step 1: Check if subject belongs to user's college and year
    if (String(row.collegeId || '').trim() !== collegeId || String(row.yearId || '').trim() !== yearId) return false;
    
    // Step 2: Check specialization filtering
    const rawSubjectSpecialization = String(row.specialization || '').trim();
    const subjectIsShared = !rawSubjectSpecialization || ['shared', 'common'].includes(rawSubjectSpecialization.toLowerCase());
    
    // If subject has no specialization (shared/general), show to all students in this year
    if (subjectIsShared) return true;
    
    // If subject has specialization, show only to students with matching specialization
    const subjectSpecialization = normalizeSpecializationForListing(rawSubjectSpecialization);
    if (!subjectSpecialization) return false; // Subject has unrecognized specialization, hide it
    
    // Match subject specialization with user specialization
    return userSpecialization === subjectSpecialization;
  }).map(publicSubject);
}

/** SuperNova V1 Google Apps Script API. Deploy as a web app with a bound spreadsheet. */
const CONFIG = {
  sessionTtlMs: 1000 * 60 * 60 * 24 * 14,
  lastSeenUpdateMs: 1000 * 60 * 5,
  recoveryTtlMs: 1000 * 60 * 15,
  recoveryVisibleMs: 20 * 1000,
  registrationIdempotencyMs: 1000 * 60 * 15,
  maxLoginAttempts: 5,
  loginWindowMs: 1000 * 60 * 15,
  hashRounds: 1200,
  sheets: ['Users', 'Sessions', 'Colleges', 'Years', 'Subjects', 'YouTube', 'PDFs', 'Announcements', 'Roles', 'Permissions', 'RolePermissions', 'UserPermissions', 'Favorites', 'Progress', 'AuditLogs', 'Settings', 'FeatureFlags', 'SecurityEvents']
};
const HEADERS = {
  Users: ['id', 'fullName', 'displayName', 'phone', 'passwordHash', 'passwordSalt', 'role', 'collegeId', 'yearId', 'year', 'specialization', 'language', 'status', 'recoveryHash', 'recoveryExpiresAt', 'recoveryUsedAt', 'createdAt', 'updatedAt'],
  Sessions: ['id', 'userId', 'tokenHash', 'deviceLabel', 'createdAt', 'expiresAt', 'lastSeenAt', 'revokedAt'],
  Colleges: ['id', 'nameEn', 'nameAr', 'status', 'createdAt', 'updatedAt'],
  Years: ['id', 'collegeId', 'nameEn', 'nameAr', 'orderIndex', 'status'],
  Subjects: ['id', 'collegeId', 'yearId', 'nameEn', 'nameAr', 'descriptionEn', 'descriptionAr', 'specialization', 'status', 'createdBy', 'createdAt', 'updatedAt'],
  YouTube: ['id', 'subjectId', 'title', 'description', 'youtubeUrl', 'youtubeVideoId', 'youtubeItemType', 'status', 'createdBy', 'createdAt', 'updatedAt', 'deletedAt'],
  PDFs: ['id', 'subjectId', 'title', 'description', 'driveFileId', 'driveUrl', 'driveItemType', 'status', 'createdBy', 'createdAt', 'updatedAt', 'deletedAt'],
  Announcements: ['id', 'scopeType', 'collegeId', 'yearId', 'subjectId', 'title', 'body', 'status', 'createdBy', 'createdAt', 'updatedAt'],
  Roles: ['id', 'key', 'labelEn', 'labelAr'],
  Permissions: ['id', 'key', 'labelEn', 'labelAr'],
  RolePermissions: ['id', 'roleId', 'permissionId', 'enabled'],
  UserPermissions: ['id', 'userId', 'permissionId', 'enabled'],
  Favorites: ['id', 'userId', 'contentType', 'contentId', 'createdAt'],
  Progress: ['id', 'userId', 'contentType', 'contentId', 'lastOpenedAt', 'progressPercent'],
  AuditLogs: ['id', 'actorId', 'action', 'targetType', 'targetId', 'timestamp', 'result', 'metadata'],
  Settings: ['id', 'key', 'value', 'updatedBy', 'updatedAt'],
  FeatureFlags: ['id', 'key', 'enabled', 'updatedBy', 'updatedAt'],
  SecurityEvents: ['id', 'type', 'phone', 'ip', 'timestamp', 'metadata']
};
const PERMISSIONS = ['view_content', 'manage_content', 'manage_youtube', 'manage_pdfs', 'manage_announcements', 'manage_students', 'manage_colleges', 'manage_years', 'manage_subjects', 'manage_roles', 'manage_permissions', 'manage_settings', 'view_audit', 'view_health', 'manage_flags', 'manage_maintenance', 'export_data'];
let requestAuthContext;
let requestCache;

function doGet() { return json({ ok: true, data: { service: 'SuperNova API', version: 'v1' } }); }
function doPost(event) {
  requestAuthContext = undefined;
  requestCache = { book: null, rows: {} };
  try {
    const body = parseBody(event);
    const action = String(body.action || '').trim();
    if (!action || !ROUTES[action]) return failure('UNKNOWN_ACTION', 'This action is not available.', 400);
    const data = ROUTES[action](body.payload || {}, body.sessionToken || '', event);
    return json({ ok: true, data: data || {} });
  } catch (error) {
    logTechnicalError(error);
    return failure(error.code || 'INTERNAL_ERROR', publicMessage(error), error.status || 500);
  } finally {
    requestAuthContext = undefined;
    requestCache = undefined;
  }
}

const ROUTES = {
  'auth.register': register,
  'auth.login': login,
  'auth.recover': recover,
  'auth.me': (payload, token) => { const context = requireSession(token); return { user: safeUser(context.user), permissions: effectivePermissions(context) }; },
  'auth.logout': logout,
  'auth.sessions.revoke': revokeSession,
  'colleges.list': listColleges,
  'years.list': listYears,
  'subjects.list': listSubjects,
  'subjects.get': getSubject,
  'content.list': listContent,
  'content.get': getContent,
  'content.create': createContent,
  'content.update': updateContent,
  'content.archive': archiveContent,
  'announcements.list': listAnnouncements,
  'favorites.list': listFavorites,
  'favorites.toggle': toggleFavorite,
  'progress.record': recordProgress,
  'search.query': searchContent,
  'admin.users.list': listUsers,
  'admin.users.update': updateUser,
  'admin.permissions.assign': assignPermission,
  'admin.colleges.create': createCollege,
  'admin.colleges.delete': deleteCollege,
  'admin.years.create': createYear,
  'admin.subjects.create': createSubject,
  'admin.audit.list': listAudit,
  'admin.health.check': healthCheck,
  'admin.settings.update': updateSetting,
  'admin.flags.update': updateFlag,
  'admin.export': exportData
};

function register(payload) {
  const fullName = validateName(payload.fullName);
  const rawPhone = payload.phone;
  validatePasswordPair(payload.password, payload.confirmPassword);
  const collegeId = validateId(payload.collegeId, 'collegeId');
  const yearId = validateId(payload.yearId, 'yearId');
  const registrationId = String(payload.registrationId || '').trim();
  if (!/^[A-Za-z0-9_-]{16,100}$/.test(registrationId)) throw apiError('INVALID_REGISTRATION_ID', 'Registration could not be identified. Please refresh and try again.', 400);
  const cachedResult = CacheService.getScriptCache().get('registration:' + registrationId);
  if (cachedResult) return JSON.parse(cachedResult);
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const normalizedName = normalizeAccountName(fullName);
    const phone = validatePhone(rawPhone);
    if (findUserByName(normalizedName)) throw apiError('NAME_EXISTS', 'An account with this name already exists.', 409);
    if (findUserByPhone(phone)) throw apiError('PHONE_EXISTS', 'An account already exists for this phone number.', 409);
    const college = mustFind('Colleges', collegeId);
    const year = mustFind('Years', yearId);
    if (year.collegeId !== college.id) throw apiError('INVALID_SCOPE', 'The selected year does not belong to that college.', 400);
    const yearName = normalizeYearName(year.nameEn || year.id);
    const specialization = resolveUserSpecialization(yearName, payload.specialization);
    const now = new Date().toISOString();
    const recoveryCode = randomCode(10);
    const passwordSecret = hashSecret(payload.password, salt());
    const recoveryHash = hashSecret(recoveryCode, getPepper()).hash;
    const user = { id: id(), fullName, displayName: fullName.split(/\s+/)[0], phone, passwordHash: passwordSecret.hash, passwordSalt: passwordSecret.salt, role: 'student', collegeId: college.id, yearId: year.id, year: yearName, specialization: specialization || null, language: 'en', status: 'active', recoveryHash, recoveryExpiresAt: new Date(Date.now() + CONFIG.recoveryTtlMs).toISOString(), recoveryUsedAt: '', createdAt: now, updatedAt: now };
    append('Users', user);
    const session = createSession(user.id, 'registration');
    const result = { sessionToken: session.rawToken, user: safeUser(user), recoveryCode, recoveryVisibleUntil: new Date(Date.now() + CONFIG.recoveryVisibleMs).toISOString(), message: 'Account created successfully.' };
    CacheService.getScriptCache().put('registration:' + registrationId, JSON.stringify(result), CONFIG.registrationIdempotencyMs / 1000);
    return result;
  } finally { lock.releaseLock(); }
}

function login(payload, _, event) {
  const phone = validatePhone(payload.phone);
  rateLimit('login:' + phone);
  const user = findUserByPhone(phone);
  if (!user || user.status !== 'active' || !verifySecret(payload.password, user.passwordHash, user.passwordSalt)) {
    recordSecurityEvent('failed_login', phone, event);
    throw apiError('INVALID_CREDENTIALS', 'The phone number or password is incorrect.', 401);
  }
  CacheService.getScriptCache().remove('login:' + phone);
  const session = createSession(user.id, payload.deviceLabel || 'browser');
  return { sessionToken: session.rawToken, expiresAt: session.expiresAt, user: safeUser(user) };
}

function recover(payload) {
  const phone = validatePhone(payload.phone);
  rateLimit('recovery:' + phone);
  const user = findUserByPhone(phone);
  if (!user || !user.recoveryHash || !constantTimeEqual(hashSecret(payload.recoveryCode, getPepper()).hash, user.recoveryHash)) throw apiError('INVALID_RECOVERY', 'The recovery code is invalid or expired.', 400);
  validatePasswordPair(payload.newPassword, payload.confirmPassword);
  user.passwordHash = hashSecret(payload.newPassword, user.passwordSalt).hash;
  user.updatedAt = new Date().toISOString();
  update('Users', user.id, user);
  revokeAllSessions(user.id);
  return { message: 'Password reset successfully.' };
}

function logout(payload, token) { const context = requireSession(token); revokeSessionById(context.session.id); return { loggedOut: true }; }
function revokeSession(payload, token) { const context = requireSession(token); const session = payload.sessionId ? mustFind('Sessions', validateId(payload.sessionId, 'sessionId')) : context.session; if (session.userId !== context.user.id && !hasPermission(context, 'manage_students')) deny(); revokeSessionById(session.id); return { revoked: true }; }
function listColleges(payload, token) { const context = token ? requireSession(token) : null; const rows = activeRows('Colleges'); return rows.filter(row => !context || context.user.role !== 'student' || row.id === context.user.collegeId).map(publicCollege); }
function listYears(payload, token) { const context = token ? requireSession(token) : null; const collegeId = payload.collegeId || (context && context.user.collegeId); if (!collegeId) throw apiError('INVALID_SCOPE', 'A college is required.', 400); if (context) assertScope(context, collegeId, null, null); return activeRows('Years').filter(row => row.collegeId === collegeId).map(publicYear); }
function listSubjects(payload, token) {
  const context = requireSession(token);
  const isStudent = context.user.role === 'student';
  const collegeId = String(isStudent ? context.user.collegeId : (payload.collegeId || context.user.collegeId) || '').trim();
  const yearId = String(isStudent ? context.user.yearId : (payload.yearId || context.user.yearId) || '').trim();
  const yearValue = isStudent ? (context.user.year || context.user.yearId) : (payload.year || payload.yearId || context.user.year || context.user.yearId);
  const userSpecialization = isSpecializationYear(yearValue) ? normalizeSpecializationForListing(isStudent ? context.user.specialization : payload.specialization || context.user.specialization) : null;
  
  if (!collegeId || !yearId) throw apiError('INCOMPLETE_PROFILE', 'Your account is missing college or academic year information.', 400);
  if (!isStudent) assertScope(context, collegeId, yearId, null);
  
  return activeRows('Subjects').filter(row => {
    if (String(row.collegeId || '').trim() !== collegeId || String(row.yearId || '').trim() !== yearId) return false;
    const rawSubjectSpecialization = String(row.specialization || '').trim();
    const subjectIsShared = !rawSubjectSpecialization || ['shared', 'common'].includes(rawSubjectSpecialization.toLowerCase());
    if (subjectIsShared) return true;
    const subjectSpecialization = normalizeSpecializationForListing(rawSubjectSpecialization);
    if (!subjectSpecialization) return false;
    return userSpecialization === subjectSpecialization;
  }).map(publicSubject);
}
function getSubject(payload, token) { const context = requireSession(token); const subject = mustFind('Subjects', validateId(payload.subjectId, 'subjectId')); assertScope(context, subject.collegeId, subject.yearId, subject.id); return publicSubject(subject); }
function listContent(payload, token) { const context = requireSession(token); const subject = mustFind('Subjects', validateId(payload.subjectId, 'subjectId')); assertScope(context, subject.collegeId, subject.yearId, subject.id); const matchesSubject = row => String(row.subjectId || '').trim() === String(subject.id).trim(); const pdfContent = activeRows('PDFs').filter(matchesSubject).flatMap(row => { try { return expandPdfContent(row); } catch (error) { const message = error && error.message ? error.message : String(error); console.error('PDF folder expansion failed during content.list. action=content.list subjectId=' + subject.id + ' folderId=' + row.driveFileId + ' message=' + message); if (error && error.stack) console.error(error.stack); return [Object.assign({}, row, { driveItemType: 'folder', pdfFolderExpandError: true, pdfFolderExpandErrorMessage: message })]; } }); return activeRows('YouTube').filter(matchesSubject).map(safeContent).concat(pdfContent.map(safeContent), activeRows('Announcements').filter(matchesSubject).map(safeContent)); }
function getContent(payload, token) { const context = requireSession(token); const content = findContent(payload.contentType, validateId(payload.contentId, 'contentId')); const subject = mustFind('Subjects', content.subjectId); assertScope(context, subject.collegeId, subject.yearId, subject.id); return safeContent(content); }
function createContent(payload, token) { const context = requirePermission(token, 'manage_content'); const subject = mustFind('Subjects', validateId(payload.subjectId, 'subjectId')); assertScope(context, subject.collegeId, subject.yearId, subject.id); const type = payload.contentType === 'youtube' ? 'YouTube' : payload.contentType === 'pdf' ? 'PDFs' : payload.contentType === 'announcement' ? 'Announcements' : ''; if (!type) throw apiError('INVALID_CONTENT_TYPE', 'Unsupported content type.', 400); const record = validateContent(payload, type, context.user.id); append(type, record); audit(context.user.id, 'content.created', type, record.id, 'success'); return safeContent(record); }
function updateContent(payload, token) { const context = requirePermission(token, 'manage_content'); const content = findContent(payload.contentType, validateId(payload.contentId, 'contentId')); const subject = mustFind('Subjects', content.subjectId); assertScope(context, subject.collegeId, subject.yearId, subject.id); const next = validateContent({ ...content, ...payload }, contentSheet(payload.contentType), context.user.id, content); update(contentSheet(payload.contentType), content.id, next); audit(context.user.id, 'content.updated', contentSheet(payload.contentType), content.id, 'success'); return safeContent(next); }
function archiveContent(payload, token) { const context = requirePermission(token, 'manage_content'); const content = findContent(payload.contentType, validateId(payload.contentId, 'contentId')); const subject = mustFind('Subjects', content.subjectId); assertScope(context, subject.collegeId, subject.yearId, subject.id); content.status = 'archived'; content.deletedAt = new Date().toISOString(); update(contentSheet(payload.contentType), content.id, content); audit(context.user.id, 'content.archived', contentSheet(payload.contentType), content.id, 'success'); return { archived: true }; }
function listAnnouncements(payload, token) { const context = requireSession(token); const collegeId = String(context.user.collegeId || '').trim(); const yearId = String(context.user.yearId || '').trim(); return activeRows('Announcements').filter(row => { const scopeType = String(row.scopeType || '').trim().toLowerCase(); const rowCollegeId = String(row.collegeId || '').trim(); const rowYearId = String(row.yearId || '').trim(); if (scopeType === 'global') return true; if (scopeType === 'college') return rowCollegeId === collegeId; if (scopeType === 'year') return rowCollegeId === collegeId && rowYearId === yearId; return scopeType === 'subject' && row.subjectId && canReadSubject(context, row.subjectId); }).map(safeContent); }
function listFavorites(payload, token) { const context = requireSession(token); return activeRows('Favorites').filter(row => row.userId === context.user.id).map(row => ({ id: row.id, contentType: row.contentType, contentId: row.contentId, createdAt: row.createdAt })); }
function toggleFavorite(payload, token) { const context = requireSession(token); const content = findContent(payload.contentType, validateId(payload.contentId, 'contentId')); const subject = mustFind('Subjects', content.subjectId); assertScope(context, subject.collegeId, subject.yearId, subject.id); const existing = activeRows('Favorites').find(row => row.userId === context.user.id && row.contentId === content.id); if (existing) { remove('Favorites', existing.id); return { favorite: false }; } append('Favorites', { id: id(), userId: context.user.id, contentType: payload.contentType, contentId: content.id, createdAt: new Date().toISOString() }); return { favorite: true }; }
function recordProgress(payload, token) { const context = requireSession(token); const content = findContent(payload.contentType, validateId(payload.contentId, 'contentId')); const subject = mustFind('Subjects', content.subjectId); assertScope(context, subject.collegeId, subject.yearId, subject.id); const percent = Math.max(0, Math.min(100, Number(payload.progressPercent) || 0)); const row = activeRows('Progress').find(item => item.userId === context.user.id && item.contentId === content.id); const next = { id: row ? row.id : id(), userId: context.user.id, contentType: payload.contentType, contentId: content.id, lastOpenedAt: new Date().toISOString(), progressPercent: percent }; row ? update('Progress', row.id, next) : append('Progress', next); return next; }
function searchContent(payload, token) { const context = requireSession(token); const query = String(payload.query || '').trim().toLowerCase(); if (query.length < 2) return []; const allowedSubjects = listSubjects({}, token).map(item => item.id); return ['Subjects', 'YouTube', 'PDFs', 'Announcements'].flatMap(sheet => activeRows(sheet).filter(row => (!row.subjectId || allowedSubjects.indexOf(row.subjectId) >= 0) && JSON.stringify(row).toLowerCase().indexOf(query) >= 0).map(safeContent)); }

function listUsers(payload, token) { const context = requirePermission(token, 'manage_students'); const query = String(payload.query || '').toLowerCase(); audit(context.user.id, 'users.listed', 'Users', '', 'success'); return activeRows('Users').filter(user => (context.user.role === 'super_admin' || (user.role === 'student' && String(user.collegeId || '').trim() === String(context.user.collegeId || '').trim() && String(user.yearId || '').trim() === String(context.user.yearId || '').trim())) && (!query || (user.fullName + user.phone).toLowerCase().indexOf(query) >= 0)).map(safeUser); }
function updateUser(payload, token) {
  const context = requirePermission(token, 'manage_students');

  const user = mustFind(
    'Users',
    validateId(payload.userId, 'userId')
  );

  if (context.user.role !== 'super_admin') {
    assertScope(context, user.collegeId, user.yearId, null);
    if (user.role !== 'student') {
      throw apiError('FORBIDDEN', 'Only the Super Admin can manage staff accounts.', 403);
    }
  }

  if (payload.role !== undefined && payload.role !== user.role && context.user.role !== 'super_admin') {
    throw apiError('FORBIDDEN', 'Only the Super Admin can change user roles.', 403);
  }

  if (payload.role !== undefined && payload.role !== user.role && context.user.id === user.id) {
    throw apiError('FORBIDDEN', 'You cannot change your own role.', 403);
  }

  if (
    payload.role &&
    !['student', 'moderator', 'admin', 'super_admin'].includes(payload.role)
  ) {
    throw apiError(
      'INVALID_ROLE',
      'Unsupported role.',
      400
    );
  }

  if (
    payload.role === 'super_admin' ||
    user.role === 'super_admin'
  ) {
    if (context.user.role !== 'super_admin') {
      throw apiError('FORBIDDEN', 'Only the existing Super Admin can manage Super Admin roles.', 403);
    }
    requirePermission(token, 'manage_roles');
  }

  if (payload.role === 'super_admin' && user.role !== 'super_admin' && activeRows('Users').some(row => row.role === 'super_admin' && row.id !== user.id)) {
    throw apiError('SUPER_ADMIN_EXISTS', 'A system Super Admin already exists.', 409);
  }

  Object.assign(
    user,
    pick(payload, [
      'role',
      'collegeId',
      'yearId',
      'status'
    ])
  );

  if (context.user.role !== 'super_admin') {
    assertScope(context, user.collegeId, user.yearId, null);
  }

  if (user.collegeId && user.yearId) {
    const year = mustFind('Years', user.yearId);
    if (year.collegeId !== user.collegeId) throw apiError('INVALID_SCOPE', 'The selected year does not belong to the user college.', 400);
  }

  if (payload.specialization !== undefined) {
    const yearValue = user.year || user.yearId;

    if (isSpecializationYear(yearValue)) {
      user.specialization =
        resolveUserSpecializationFromValue(
          payload.specialization
        );
    } else {
      user.specialization = null;
    }
  }

  if (payload.yearId !== undefined) {
    const year = mustFind(
      'Years',
      validateId(payload.yearId, 'yearId')
    );

    if (user.collegeId && year.collegeId !== user.collegeId) {
      throw apiError(
        'INVALID_SCOPE',
        'The selected year does not belong to the user college.',
        400
      );
    }

    user.yearId = year.id;
    user.year = normalizeYearName(
      year.nameEn || year.id
    );

    if (!isSpecializationYear(user.year)) {
      user.specialization = null;
    } else if (payload.specialization === undefined) {
      user.specialization =
        resolveUserSpecializationFromValue(
          user.specialization
        );
    }
  }

  user.updatedAt = new Date().toISOString();

  update(
    'Users',
    user.id,
    user
  );

  if (user.status !== 'active') {
    revokeAllSessions(user.id);
  }

  audit(
    context.user.id,
    'user.updated',
    'Users',
    user.id,
    'success'
  );

  return safeUser(user);
}
function assignPermission(payload, token) { const context = requirePermission(token, 'manage_permissions'); const user = mustFind('Users', validateId(payload.userId, 'userId')); if (context.user.role !== 'super_admin') assertScope(context, user.collegeId, user.yearId, null); const permission = String(payload.permission || ''); if (PERMISSIONS.indexOf(permission) < 0) throw apiError('INVALID_PERMISSION', 'Unsupported permission.', 400); if (user.role === 'super_admin' && context.user.role !== 'super_admin') deny('FORBIDDEN', 'Only the Super Admin can manage Super Admin permissions.', 403); const restricted = ['manage_roles', 'manage_permissions', 'manage_settings', 'manage_flags', 'export_data']; if (context.user.role !== 'super_admin' && restricted.indexOf(permission) >= 0) deny('FORBIDDEN', 'This permission is reserved for the Super Admin.', 403); const row = activeRows('UserPermissions').find(item => item.userId === user.id && item.permissionId === permission); const next = { id: row ? row.id : id(), userId: user.id, permissionId: permission, enabled: Boolean(payload.enabled) }; row ? update('UserPermissions', row.id, next) : append('UserPermissions', next); audit(context.user.id, 'permission.assigned', 'UserPermissions', user.id, 'success'); return next; }
function createCollege(payload, token) { const context = requirePermission(token, 'manage_colleges'); if (context.user.role !== 'super_admin') deny('FORBIDDEN', 'Only the Super Admin can create colleges.'); const nameEn = validateName(payload.nameEn); const record = { id: id(), nameEn, nameAr: validateName(payload.nameAr || nameEn), status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }; append('Colleges', record); audit(context.user.id, 'college.created', 'Colleges', record.id, 'success'); return publicCollege(record); }
function deleteCollege(payload, token) { const context = requireSession(token); if (context.user.role !== 'super_admin') deny('FORBIDDEN', 'Only a super admin can delete colleges.'); const collegeId = validateId(payload.collegeId, 'collegeId'); if (['college_computers', 'college_health'].includes(collegeId)) throw apiError('PROTECTED_COLLEGE', 'This college is protected and cannot be deleted.', 400); const tab = sheet('Colleges'); const values = tab.getDataRange().getValues(); const headers = values[0]; const idIndex = headers.indexOf('id'); if (idIndex < 0) throw apiError('INVALID_SCHEMA', 'The Colleges sheet is missing its id column.', 500); const rowIndex = values.findIndex((row, index) => index > 0 && String(row[idIndex]) === collegeId); if (rowIndex < 0) throw apiError('NOT_FOUND', 'College not found.', 404); const lock = LockService.getScriptLock(); lock.waitLock(30000); try { tab.deleteRow(rowIndex + 1); invalidateRows('Colleges'); audit(context.user.id, 'college.deleted', 'Colleges', collegeId, 'success'); } finally { lock.releaseLock(); } return { deleted: true, collegeId }; }
function createYear(payload, token) { const context = requirePermission(token, 'manage_years'); const college = mustFind('Colleges', validateId(payload.collegeId, 'collegeId')); assertScope(context, college.id, null, null); const record = { id: id(), collegeId: college.id, nameEn: validateName(payload.nameEn), nameAr: validateName(payload.nameAr || payload.nameEn), orderIndex: Number(payload.orderIndex) || 1, status: 'active' }; append('Years', record); audit(context.user.id, 'year.created', 'Years', record.id, 'success'); return publicYear(record); }
function createSubject(payload, token) { const context = requirePermission(token, 'manage_subjects'); const college = mustFind('Colleges', validateId(payload.collegeId, 'collegeId')); const year = mustFind('Years', validateId(payload.yearId, 'yearId')); if (year.collegeId !== college.id) throw apiError('INVALID_SCOPE', 'Year does not belong to college.', 400); assertScope(context, college.id, year.id, null); const specialization = resolveUserSpecializationFromValue(payload.specialization); const record = { id: id(), collegeId: college.id, yearId: year.id, nameEn: validateName(payload.nameEn), nameAr: validateName(payload.nameAr || payload.nameEn), descriptionEn: String(payload.descriptionEn || '').slice(0, 1000), descriptionAr: String(payload.descriptionAr || '').slice(0, 1000), specialization: specialization || '', status: 'active', createdBy: context.user.id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }; append('Subjects', record); audit(context.user.id, 'subject.created', 'Subjects', record.id, 'success'); return publicSubject(record); }
function listAudit(payload, token) { requirePermission(token, 'view_audit'); return activeRows('AuditLogs').slice(-100).reverse().map(row => ({ ...row })); }
function healthCheck(payload, token) { requirePermission(token, 'view_health'); const checks = CONFIG.sheets.map(sheet => { try { const rows = activeRows(sheet); return { service: sheet, status: rows ? 'Healthy' : 'Warning', detail: 'Sheet reachable' }; } catch (error) { return { service: sheet, status: 'Unavailable', detail: 'Sheet unavailable' }; } }); return { checks, timestamp: new Date().toISOString() }; }
function updateSetting(payload, token) { const context = requirePermission(token, 'manage_settings'); const key = validateKey(payload.key); upsertKey('Settings', key, String(payload.value || ''), context.user.id); audit(context.user.id, 'setting.updated', 'Settings', key, 'success'); return { key, value: String(payload.value || '') }; }
function updateFlag(payload, token) { const context = requirePermission(token, 'manage_flags'); const key = validateKey(payload.key); upsertKey('FeatureFlags', key, Boolean(payload.enabled), context.user.id); audit(context.user.id, 'flag.updated', 'FeatureFlags', key, 'success'); return { key, enabled: Boolean(payload.enabled) }; }
function exportData(payload, token) { const context = requirePermission(token, 'export_data'); const output = {}; CONFIG.sheets.filter(sheet => !['Users', 'Sessions', 'SecurityEvents'].includes(sheet)).forEach(sheet => { output[sheet] = activeRows(sheet).map(row => safeExportRow(sheet, row)); }); audit(context.user.id, 'data.exported', 'Platform', '', 'success'); return { exportedAt: new Date().toISOString(), data: output }; }

function requireSession(rawToken) { if (!rawToken || rawToken.length < 24) deny(); const tokenHash = hashSecret(rawToken, getPepper()).hash; if (requestAuthContext && requestAuthContext.tokenHash === tokenHash) return requestAuthContext.context; const session = findOne('Sessions', 'tokenHash', tokenHash); if (!session || session.revokedAt || new Date(session.expiresAt).getTime() < Date.now()) deny('SESSION_EXPIRED', 'Your session has expired.'); const user = mustFind('Users', session.userId); if (user.status !== 'active') deny(); const lastSeenAt = new Date(session.lastSeenAt || session.createdAt || 0).getTime(); if (!lastSeenAt || Date.now() - lastSeenAt >= CONFIG.lastSeenUpdateMs) { session.lastSeenAt = new Date().toISOString(); update('Sessions', session.id, session); } const context = { user, session }; requestAuthContext = { tokenHash, context }; return context; }
function requirePermission(token, permission) { const context = requireSession(token); if (!hasPermission(context, permission)) deny('FORBIDDEN', 'You do not have permission to perform this action.'); return context; }
function hasPermission(context, permission) { if (context.user.role === 'super_admin') return true; return effectivePermissions(context).indexOf(permission) >= 0; }
function effectivePermissions(context) { if (context._permissions) return context._permissions.slice(); if (context.user.role === 'super_admin') return PERMISSIONS.slice(); const permissions = new Set(); const explicitRows = activeRows('UserPermissions').filter(row => row.userId === context.user.id); const explicitKeys = new Set(explicitRows.map(row => row.permissionId)); explicitRows.filter(row => String(row.enabled) === 'true' || row.enabled === true).forEach(row => permissions.add(row.permissionId)); const role = findOne('Roles', 'key', context.user.role); if (role) activeRows('RolePermissions').filter(row => row.roleId === role.id && !explicitKeys.has(row.permissionId) && (String(row.enabled) === 'true' || row.enabled === true)).forEach(row => permissions.add(row.permissionId)); context._permissions = Array.from(permissions); return context._permissions.slice(); }
function assertScope(context, collegeId, yearId, subjectId, allowStaffScope) { if (context.user.role === 'super_admin' || (allowStaffScope && ['admin', 'moderator'].includes(context.user.role))) return; if (String(context.user.collegeId || '').trim() !== String(collegeId || '').trim() || (yearId && String(context.user.yearId || '').trim() !== String(yearId).trim())) deny('FORBIDDEN', 'This resource is outside your academic scope.'); if (subjectId && !canReadSubject(context, subjectId)) deny('FORBIDDEN', 'This subject is outside your academic scope.'); }
function canReadSubject(context, subjectId) { const subject = findOne('Subjects', 'id', String(subjectId || '').trim()); if (!subject || context.user.role !== 'student') return Boolean(subject); if (String(subject.collegeId || '').trim() !== String(context.user.collegeId || '').trim() || String(subject.yearId || '').trim() !== String(context.user.yearId || '').trim()) return false; const rawSpecialization = String(subject.specialization || '').trim(); if (!rawSpecialization || ['shared', 'common'].includes(rawSpecialization.toLowerCase())) return true; const subjectSpecialization = normalizeSpecialization(rawSpecialization); return Boolean(subjectSpecialization && normalizeSpecialization(context.user.specialization) === subjectSpecialization); }

function resolveUserSpecialization(yearValue, specializationValue) {
  const yearName = normalizeYearName(yearValue);
  if (!isSpecializationYear(yearName)) return null;
  return resolveUserSpecializationFromValue(specializationValue);
}
function resolveUserSpecializationFromValue(value) {
  const rawValue = String(value || '').trim();
  if (!rawValue || rawValue.toLowerCase() === 'null') return null;
  const candidate = normalizeSpecialization(rawValue);
  if (!candidate) throw apiError('INVALID_SPECIALIZATION', 'Please choose a valid specialization.', 400);
  return candidate;
}
function normalizeSpecialization(value) {
  const candidate = String(value || '').trim().replace(/\s+/g, ' ');
  if (!candidate || candidate.toLowerCase() === 'null') return null;
  const allowed = ['AI & Data Science', 'Bioinformatics', 'Networks & Cyber Security', 'Software Engineering'];
  const aliases = { 'artificial intelligence and data science': 'AI & Data Science', 'artificial intelligence & data science': 'AI & Data Science' };
  const lowered = candidate.toLowerCase();
  const match = aliases[lowered] || allowed.find(option => option.toLowerCase() === lowered);
  if (!match) return null;
  return match;
}
function normalizeSpecializationForListing(value) { return normalizeSpecialization(value); }
function normalizeYearName(value) {
  const yearName = String(value || '').trim();
  if (!yearName) return '';
  const normalized = yearName.toLowerCase();
  if (normalized.includes('first') || normalized.includes('year 1')) return 'First Year';
  if (normalized.includes('second') || normalized.includes('year 2')) return 'Second Year';
  if (normalized.includes('third') || normalized.includes('year 3')) return 'Third Year';
  return yearName;
}
function isSpecializationYear(yearValue) {
  const yearName = normalizeYearName(yearValue);
  return /third year|year 3|3rd/i.test(yearName);
}
function validateContent(payload, type, actorId, existing) { const record = existing || { id: id(), createdAt: new Date().toISOString(), createdBy: actorId }; record.title = validateName(payload.title); record.description = String(payload.description || '').slice(0, 2000); record.subjectId = validateId(payload.subjectId, 'subjectId'); record.status = ['active', 'draft', 'archived'].includes(payload.status) ? payload.status : 'active'; record.updatedAt = new Date().toISOString(); if (type === 'YouTube') { const itemType = String(payload.youtubeItemType || record.youtubeItemType || '').trim().toLowerCase() === 'playlist' ? 'playlist' : 'video'; const videoId = extractYouTubeId(payload.youtubeUrl); const playlistId = extractYouTubePlaylistId(payload.youtubeUrl); if (itemType === 'playlist' ? !playlistId : !videoId) throw apiError('INVALID_URL', 'Enter a valid YouTube URL.', 400); record.youtubeUrl = payload.youtubeUrl; record.youtubeItemType = itemType; record.youtubeVideoId = itemType === 'video' ? videoId : ''; } if (type === 'PDFs') { const itemType = String(payload.driveItemType || record.driveItemType || '').trim().toLowerCase() === 'folder' ? 'folder' : 'file'; record.driveFileId = validateId(payload.driveFileId, 'driveFileId'); record.driveUrl = String(payload.driveUrl || record.driveUrl || ''); record.driveItemType = itemType; } if (type === 'Announcements') { record.scopeType = ['global', 'college', 'year', 'subject'].includes(payload.scopeType) ? payload.scopeType : 'global'; record.collegeId = payload.collegeId || ''; record.yearId = payload.yearId || ''; record.subjectId = payload.subjectId || ''; record.body = String(payload.body || '').slice(0, 5000); } return record; }
function contentSheet(type) { return type === 'youtube' ? 'YouTube' : type === 'pdf' ? 'PDFs' : 'Announcements'; }
function findContent(type, contentId) { const sheetName = contentSheet(type); const direct = findOne(sheetName, 'id', contentId); if (direct) return direct; if (sheetName === 'PDFs') { const child = activeRows('PDFs').flatMap(expandPdfContent).find(row => row.id === contentId); if (child) return child; } throw apiError('NOT_FOUND', 'Resource not found.', 404); }
function normalizePdfItemType(row) { return String((row && row.driveItemType) || '').trim().toLowerCase() === 'folder' ? 'folder' : 'file'; }
function normalizeYoutubeItemType(row) { return String(row.youtubeItemType || '').trim().toLowerCase() === 'playlist' ? 'playlist' : 'video'; }
function extractYouTubePlaylistId(url) { const match = String(url || '').match(/[?&]list=([A-Za-z0-9_-]{6,})/); return match ? match[1] : ''; }
function collectPdfFilesRecursive(folder, sourceRow) { const result = []; if (!folder || typeof folder.getId !== 'function') { throw new Error('The PDF folder object is invalid.'); } const folderId = String(folder.getId() || 'unknown'); const files = folder.getFiles(); while (files.hasNext()) { const file = files.next(); try { const mimeType = file && typeof file.getMimeType === 'function' ? file.getMimeType() : ''; const name = file && typeof file.getName === 'function' ? file.getName() : ''; const fileId = file && typeof file.getId === 'function' ? file.getId() : ''; const url = file && typeof file.getUrl === 'function' ? file.getUrl() : ''; if (mimeType === 'application/pdf' || /\.pdf$/i.test(name)) { result.push(Object.assign({}, sourceRow, { id: fileId, title: name, description: sourceRow.description || '', driveFileId: fileId, driveUrl: url, driveItemType: 'file', sourceFolderId: folderId })); } } catch (error) { const fileId = file && typeof file.getId === 'function' ? file.getId() : 'unknown'; const fileName = file && typeof file.getName === 'function' ? file.getName() : 'unknown'; throw new Error('Failed while reading a PDF file from folderId=' + folderId + ' fileId=' + fileId + ' fileName=' + fileName + '. ' + (error && error.message ? error.message : String(error))); } } const subfolders = folder.getFolders(); while (subfolders.hasNext()) { const subfolder = subfolders.next(); try { result.push(...collectPdfFilesRecursive(subfolder, sourceRow)); } catch (error) { const subfolderId = subfolder && typeof subfolder.getId === 'function' ? subfolder.getId() : 'unknown'; throw new Error('Failed while traversing PDF subfolderId=' + subfolderId + '. ' + (error && error.message ? error.message : String(error))); } } return result; }
function expandPdfContent(row) { if (!row) return activeRows('PDFs').flatMap(pdfRow => expandPdfContent(pdfRow)); if (normalizePdfItemType(row) !== 'folder') return [Object.assign({}, row, { driveItemType: 'file' })]; const folderId = String(row.driveFileId || '').trim(); try { const folder = DriveApp.getFolderById(validateId(folderId, 'driveFileId')); const pdfFiles = collectPdfFilesRecursive(folder, row); return pdfFiles.length > 0 ? pdfFiles : [Object.assign({}, row, { driveItemType: 'folder' })]; } catch (error) { const message = error && error.message ? error.message : String(error); console.error('Unable to expand PDF folder. folderId=' + folderId + ' message=' + message); if (error && error.stack) console.error(error.stack); if (error && !error.code) error.code = 'PDF_FOLDER_EXPAND_FAILED'; throw error; } }
function safeContent(row) { const output = omit(row, ['passwordHash', 'passwordSalt', 'passwordFingerprint', 'recoveryHash', 'recoveryExpiresAt', 'recoveryUsedAt', 'tokenHash']); if (Object.prototype.hasOwnProperty.call(row, 'driveFileId')) { output.contentType = 'pdf'; output.driveItemType = normalizePdfItemType(row); } if (Object.prototype.hasOwnProperty.call(row, 'youtubeUrl')) { output.contentType = 'youtube'; output.youtubeItemType = normalizeYoutubeItemType(row); if (output.youtubeItemType === 'playlist') output.youtubePlaylistId = extractYouTubePlaylistId(row.youtubeUrl) || String(row.youtubeVideoId || '').trim(); } return output; }
function safeUser(row) { return omit(row, ['passwordHash', 'passwordSalt', 'passwordFingerprint', 'recoveryHash', 'recoveryExpiresAt', 'recoveryUsedAt', 'tokenHash', 'language']); }
function safeExportRow(sheetName, row) { return sheetName === 'Users' ? safeUser(row) : sheetName === 'Sessions' ? omit(row, ['tokenHash']) : safeContent(row); }
function publicCollege(row) { return pick(row, ['id', 'nameEn', 'nameAr', 'status']); }
function publicYear(row) { return pick(row, ['id', 'collegeId', 'nameEn', 'nameAr', 'orderIndex', 'status']); }
function publicSubject(row) { return pick(row, ['id', 'collegeId', 'yearId', 'nameEn', 'nameAr', 'descriptionEn', 'descriptionAr', 'specialization', 'status']); }

function createSession(userId, deviceLabel) { const rawToken = randomCode(48); const now = new Date(); const session = { id: id(), userId, tokenHash: hashSecret(rawToken, getPepper()).hash, deviceLabel: String(deviceLabel).slice(0, 80), createdAt: now.toISOString(), expiresAt: new Date(now.getTime() + CONFIG.sessionTtlMs).toISOString(), lastSeenAt: now.toISOString(), revokedAt: '' }; append('Sessions', session); return { rawToken, expiresAt: session.expiresAt }; }
function revokeAllSessions(userId) { activeRows('Sessions').filter(row => row.userId === userId && !row.revokedAt).forEach(row => { row.revokedAt = new Date().toISOString(); update('Sessions', row.id, row); }); }
function revokeSessionById(sessionId) { const row = mustFind('Sessions', sessionId); row.revokedAt = new Date().toISOString(); update('Sessions', sessionId, row); }
function rateLimit(key) { const cache = CacheService.getScriptCache(); const now = Date.now(); const current = JSON.parse(cache.get(key) || '{"count":0,"startedAt":0}'); if (now - current.startedAt > CONFIG.loginWindowMs) { cache.put(key, JSON.stringify({ count: 1, startedAt: now }), 900); return; } if (current.count >= CONFIG.maxLoginAttempts) throw apiError('RATE_LIMITED', 'Too many attempts. Try again later.', 429); current.count++; cache.put(key, JSON.stringify(current), 900); }
function validateName(value) { const name = String(value || '').trim().replace(/\s+/g, ' '); if (name.length < 2 || name.length > 100) throw apiError('INVALID_NAME', 'Enter a valid name.', 400); return name; }
function normalizePhone(value) {
  let phone = String(value || '').trim().replace(/[\s()-]/g, '');
  if (/^00[0-9]+$/.test(phone)) phone = '+' + phone.slice(2);
  if (/^0?1[0-9]{9}$/.test(phone)) phone = '+20' + phone.replace(/^0/, '');
  else if (/^201[0-9]{9}$/.test(phone)) phone = '+20' + phone.replace(/^20/, '');
  else if (/^\+201[0-9]{9}$/.test(phone)) phone = phone;
  else if (/^\+[0-9]{8,15}$/.test(phone)) phone = phone;
  else if (/^[0-9]{8,15}$/.test(phone)) phone = phone;
  else throw apiError('INVALID_PHONE', 'Enter a valid phone number.', 400);
  return phone;
}
function validatePhone(value) { return normalizePhone(value); }
function normalizeAccountName(value) { return String(value || '').trim().replace(/\s+/g, ' ').toLowerCase(); }
function findUserByName(normalizedName) { return rows('Users').find(row => normalizeAccountName(row.fullName) === normalizedName); }
function validatePasswordPair(password, confirmPassword) { if (password !== confirmPassword) throw apiError('PASSWORD_MISMATCH', 'Passwords do not match.', 400); if (!/(?=.{10,})(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])/.test(String(password || ''))) throw apiError('WEAK_PASSWORD', 'Password must be 10+ characters with upper, lower, number, and special character.', 400); }
function validateId(value, label) { const result = String(value || '').trim(); if (!/^[A-Za-z0-9_-]{6,80}$/.test(result)) throw apiError('INVALID_ID', 'Invalid ' + label + '.', 400); return result; }
function validateKey(value) { const key = String(value || '').trim(); if (!/^[A-Za-z][A-Za-z0-9_.-]{1,80}$/.test(key)) throw apiError('INVALID_KEY', 'Invalid setting key.', 400); return key; }
function extractYouTubeId(url) { const match = String(url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/); return match ? match[1] : ''; }
function hashSecret(secret, saltValue) { let value = saltValue + ':' + String(secret); for (let i = 0; i < CONFIG.hashRounds; i++) value = bytesToHex(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, value)); return { hash: value, salt: saltValue }; }
function bytesToHex(bytes) { return bytes.map(byte => { const value = byte < 0 ? byte + 256 : byte; return (value < 16 ? '0' : '') + value.toString(16); }).join(''); }
function verifySecret(secret, hash, saltValue) { return Boolean(hash && saltValue && constantTimeEqual(hashSecret(secret, saltValue).hash, hash)); }
function salt() { return randomCode(24); }
function randomCode(length) { const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'; let result = ''; const bytes = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); for (let i = 0; i < length; i++) result += chars.charAt(parseInt(bytes.substr((i * 2) % bytes.length, 2), 16) % chars.length); return result; }
function getPepper() { const properties = PropertiesService.getScriptProperties(); const pepper = properties.getProperty('SUPERNOVA_PEPPER'); if (!pepper) throw apiError('SERVER_NOT_CONFIGURED', 'Authentication is not configured.', 500); return pepper; }
function constantTimeEqual(a, b) { a = String(a || ''); b = String(b || ''); if (a.length !== b.length) return false; let result = 0; for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i); return result === 0; }
function assertSheet(name) { if (CONFIG.sheets.indexOf(name) < 0) throw apiError('INVALID_SHEET', 'Invalid data source.', 500); }
function sheet(name) { assertSheet(name); const book = getBook(); let tab = book.getSheetByName(name); if (!tab) { tab = book.insertSheet(name); tab.appendRow(HEADERS[name]); } ensureSheetHeaders(tab, name); return tab; }
function getBook() { if (requestCache && requestCache.book) return requestCache.book; const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SUPERNOVA_SPREADSHEET_ID'); if (!spreadsheetId) throw apiError('SERVER_NOT_CONFIGURED', 'Database is not configured.', 500); const book = SpreadsheetApp.openById(spreadsheetId); if (requestCache) requestCache.book = book; return book; }
function ensureSheetHeaders(tab, name) { const expected = HEADERS[name]; const lastColumn = tab.getLastColumn(); const current = lastColumn ? tab.getRange(1, 1, 1, lastColumn).getValues()[0].map(String) : []; if (!current.length) { tab.getRange(1, 1, 1, expected.length).setValues([expected]); return; } expected.filter(header => current.indexOf(header) < 0).forEach(header => { tab.insertColumnAfter(tab.getLastColumn()); tab.getRange(1, tab.getLastColumn()).setValue(header); }); }
function rows(name) {
  if (requestCache && requestCache.rows[name]) return requestCache.rows[name];
  const tab = sheet(name);
  const values = tab.getDataRange().getValues();
  let result = [];
  if (values.length >= 2) {
    const headers = values.shift();
    result = values.filter(row => row.some(cell => cell !== '')).map(row => headers.reduce((object, header, index) => { object[header] = row[index] instanceof Date ? row[index].toISOString() : row[index]; return object; }, {}));
  }
  if (requestCache) requestCache.rows[name] = result;
  return result;
}
function invalidateRows(name) { if (requestCache) delete requestCache.rows[name]; }
function activeRows(name) { return rows(name).filter(row => row.status !== 'archived'); }
function findOne(name, key, value) { return rows(name).find(row => String(row[key]) === String(value)); }
function findUserByPhone(value) { const phone = normalizePhone(value); const user = rows('Users').find(row => { try { return normalizePhone(row.phone) === phone; } catch (error) { return false; } }); if (user && String(user.phone) !== phone) { user.phone = phone; update('Users', user.id, user); } return user; }
function mustFind(name, value) { const row = findOne(name, 'id', value); if (!row) throw apiError('NOT_FOUND', 'Resource not found.', 404); return row; }
function append(name, object) { const tab = sheet(name); const headers = getSheetHeaders(tab); tab.appendRow(headers.map(header => object[header] === undefined ? '' : object[header])); if (name === 'Users') writeCanonicalUserPhone(tab, tab.getLastRow(), object.phone); invalidateRows(name); }
function getSheetHeaders(tab) { return tab.getRange(1, 1, 1, tab.getLastColumn()).getValues()[0].map(String); }
function update(name, idValue, object) { const tab = sheet(name); const values = tab.getDataRange().getValues(); const headers = values[0]; const idIndex = headers.indexOf('id'); for (let rowIndex = 1; rowIndex < values.length; rowIndex++) if (String(values[rowIndex][idIndex]) === String(idValue)) { const targetRow = rowIndex + 1; tab.getRange(targetRow, 1, 1, headers.length).setValues([headers.map(header => object[header] === undefined ? '' : object[header])]); if (name === 'Users') writeCanonicalUserPhone(tab, targetRow, object.phone); invalidateRows(name); return; } throw apiError('NOT_FOUND', 'Resource not found.', 404); }
function writeCanonicalUserPhone(tab, rowNumber, phone) { const phoneColumn = HEADERS.Users.indexOf('phone') + 1; tab.getRange(rowNumber, phoneColumn).setNumberFormat('@'); tab.getRange(rowNumber, phoneColumn).setValue(String(phone || '')); }
function remove(name, idValue) { const tab = sheet(name); const values = tab.getDataRange().getValues(); const idIndex = values[0].indexOf('id'); for (let rowIndex = 1; rowIndex < values.length; rowIndex++) if (String(values[rowIndex][idIndex]) === String(idValue)) { tab.deleteRow(rowIndex + 1); invalidateRows(name); return; } }
function upsertKey(name, key, value, actor) { const existing = findOne(name, 'key', key); const row = { id: existing ? existing.id : id(), key, value, enabled: value, updatedBy: actor, updatedAt: new Date().toISOString() }; if (existing) update(name, existing.id, row); else append(name, row); }
function audit(actorId, action, targetType, targetId, result) { append('AuditLogs', { id: id(), actorId, action, targetType, targetId, timestamp: new Date().toISOString(), result, metadata: '' }); }
function recordSecurityEvent(type, phone, event) { append('SecurityEvents', { id: id(), type, phone: normalizePhone(phone), ip: '', timestamp: new Date().toISOString(), metadata: event && event.parameter ? JSON.stringify(event.parameter).slice(0, 200) : '' }); }
function id() { return Utilities.getUuid().replace(/-/g, '').slice(0, 24); }
function parseBody(event) { try { return JSON.parse(event.postData.contents || '{}'); } catch (error) { throw apiError('INVALID_JSON', 'Request body must be valid JSON.', 400); } }
function json(body) { return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON); }
function failure(code, message, status) { return json({ ok: false, error: { code, message } }); }
function apiError(code, message, status) { const error = new Error(message); error.code = code; error.status = status; return error; }
function deny(code, message, status) { throw apiError(code || 'UNAUTHORIZED', message || 'Unauthorized.', status || (code === 'FORBIDDEN' ? 403 : 401)); }
function publicMessage(error) { return error.code && error.code !== 'INTERNAL_ERROR' ? error.message : 'Something went wrong. Please try again.'; }
function logTechnicalError(error) { console.error(JSON.stringify({ message: error.message, code: error.code || 'INTERNAL_ERROR', stack: error.stack || '' })); }
function omit(object, keys) { const output = {}; Object.keys(object || {}).forEach(key => { if (keys.indexOf(key) < 0) output[key] = object[key]; }); return output; }
function pick(object, keys) { const output = {}; keys.forEach(key => { if (object[key] !== undefined) output[key] = object[key]; }); return output; }