import { SUPERNOVA_API_URL } from './config.js';

const translations = {
  en: {
    'nav.explore': 'Explore', 'nav.promise': 'Our promise', 'nav.login': 'Log in', 'nav.join': 'Join SuperNova',
    'hero.eyebrow': 'A clearer way to learn', 'hero.title': 'Your next<br><em>breakthrough</em><br>starts here.', 'hero.body': 'A calm, connected home for your college journey. Find the right material, keep your momentum, and make every study session count.', 'hero.cta': 'Start learning <span>↗</span>', 'hero.secondary': 'See how it works <span>↓</span>', 'hero.trust': 'Students building better habits', 'hero.live': 'Your learning space', 'hero.current': 'CURRENT FOCUS', 'hero.subject': 'Data Structures', 'hero.streak': '7 day streak', 'hero.streakBody': 'Keep your light on.', 'promise.title': 'Less searching.<br><span>More becoming.</span>', 'promise.body': 'SuperNova brings your subjects, trusted resources, and study rhythm into one thoughtful place. Built for the way students actually learn.', 'journey.title': 'Everything<br><span>in orbit.</span>', 'journey.body': 'The important things are close at hand, without the noise.', 'features.library.title': 'One focused library', 'features.library.body': 'Move from college to year to subject without losing your place.', 'features.rhythm.title': 'Find your rhythm', 'features.rhythm.body': 'See what is new, save what matters, and pick up where you left off.', 'features.community.title': 'Made to grow with you', 'features.community.body': 'A flexible platform for every college, every year, every next step.', footer: 'Built for curious minds · 2026', 'login.title': 'Good to<br><em>see you.</em>', 'login.body': 'Your next session is waiting.', 'login.remember': 'Remember me', 'login.forgot': 'Forgot password?', 'login.submit': 'Log in <span>↗</span>', 'login.new': 'New to SuperNova?', 'register.title': 'Make room<br>to <em>grow.</em>', 'register.body': 'Create your space in less than a minute.', 'register.terms': 'I agree to the SuperNova terms and privacy policy.', 'register.submit': 'Create my space <span>↗</span>', 'register.existing': 'Already have an account?', 'auth.artEyebrow': 'Your orbit is ready', 'auth.quote': '“The future belongs to those who keep learning.”', 'form.fullName': 'Full name', 'form.phone': 'Phone number', 'form.password': 'Password', 'form.confirmPassword': 'Confirm password', 'form.college': 'College', 'form.year': 'Academic year', 'form.specialization': 'Specialization', 'form.chooseCollege': 'Choose your college', 'form.chooseYear': 'Choose your year', 'form.language': 'Language'
  },
  ar: {
    'nav.explore': 'استكشف', 'nav.promise': 'رؤيتنا', 'nav.login': 'تسجيل الدخول', 'nav.join': 'انضم إلى سوبرنوفا', 'hero.eyebrow': 'طريقة أوضح للتعلم', 'hero.title': 'إنجازك<br><em>القادم</em><br>يبدأ هنا.', 'hero.body': 'مساحة هادئة ومترابطة لرحلتك الجامعية. اعثر على المحتوى المناسب، وحافظ على تقدمك، واجعل كل جلسة مذاكرة مهمة.', 'hero.cta': 'ابدأ التعلم <span>↗</span>', 'hero.secondary': 'اكتشف كيف نعمل <span>↓</span>', 'hero.trust': 'طلاب يبنون عادات أفضل', 'hero.live': 'مساحتك التعليمية', 'hero.current': 'التركيز الحالي', 'hero.subject': 'هياكل البيانات', 'hero.streak': '7 أيام متتالية', 'hero.streakBody': 'حافظ على نورك.', 'promise.title': 'بحث أقل.<br><span>وتطور أكثر.</span>', 'promise.body': 'تجمع سوبرنوفا موادك الدراسية ومصادرك الموثوقة وإيقاع مذاكرتك في مكان واحد.', 'journey.title': 'كل شيء<br><span>في مدارك.</span>', 'journey.body': 'المهم قريب منك، بلا ضوضاء.', 'features.library.title': 'مكتبة مركزة', 'features.library.body': 'انتقل من الكلية إلى السنة ثم المادة دون أن تفقد مكانك.', 'features.rhythm.title': 'اكتشف إيقاعك', 'features.rhythm.body': 'شاهد الجديد، واحفظ ما يهمك، واستأنف من حيث توقفت.', 'features.community.title': 'تنمو معك', 'features.community.body': 'منصة مرنة لكل كلية وكل سنة وكل خطوة قادمة.', footer: 'صُممت للعقول الفضولية · 2026', 'login.title': 'سعيدون<br><em>برؤيتك.</em>', 'login.body': 'جلستك القادمة بانتظارك.', 'login.remember': 'تذكرني', 'login.forgot': 'هل نسيت كلمة المرور؟', 'login.submit': 'تسجيل الدخول <span>↗</span>', 'login.new': 'جديد في سوبرنوفا؟', 'register.title': 'اترك مساحة<br><em>للنمو.</em>', 'register.body': 'أنشئ مساحتك في أقل من دقيقة.', 'register.terms': 'أوافق على شروط سوبرنوفا وسياسة الخصوصية.', 'register.submit': 'أنشئ مساحتي <span>↗</span>', 'register.existing': 'لديك حساب بالفعل؟', 'auth.artEyebrow': 'مدارك جاهز', 'auth.quote': '«المستقبل لمن يواصل التعلم.»', 'form.fullName': 'الاسم الكامل', 'form.phone': 'رقم الهاتف', 'form.password': 'كلمة المرور', 'form.confirmPassword': 'تأكيد كلمة المرور', 'form.college': 'الكلية', 'form.year': 'السنة الدراسية', 'form.specialization': 'التخصص', 'form.chooseCollege': 'اختر كليتك', 'form.chooseYear': 'اختر سنتك', 'form.language': 'اللغة'
  }
};

const API_URL = SUPERNOVA_API_URL;
const storage = { get: key => window.localStorage.getItem(key), set: (key, value) => window.localStorage.setItem(key, value), remove: key => window.localStorage.removeItem(key) };
const sessionToken = () => storage.get('supernova-session') || '';
const rootFile = file => new URL(`../../${file}`, import.meta.url).href;
let authPromise;

const sharedStyles = document.createElement('link');
sharedStyles.rel = 'stylesheet';
sharedStyles.href = new URL('../css/shared-pages.css', import.meta.url);
document.head.append(sharedStyles);

function applyEnglish() {
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(element => { const value = translations.en[element.dataset.i18n]; if (value) element.innerHTML = value; });
}

function getAuthenticatedProfile() {
  if (!authPromise) authPromise = request('auth.me');
  return authPromise;
}

function clearAuthAndRedirect() {
  storage.remove('supernova-session');
  redirect('login.html');
}

function bindBackNavigation() {
  const path = window.location.pathname;
  if (!['/pages/college.html', '/pages/year.html', '/pages/subject.html'].some(page => path.endsWith(page))) return;
  const fallback = path.endsWith('/subject.html') ? 'dashboard.html' : path.endsWith('/year.html') ? 'pages/college.html' : path.endsWith('/college.html') ? 'dashboard.html' : 'dashboard.html';
  document.querySelectorAll('.site-header .button-ghost').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const referrer = document.referrer ? new URL(document.referrer) : null;
      const currentPath = path.replace(/\/index\.html$/, '/');
      if (referrer && referrer.origin === window.location.origin) {
        const referrerPath = referrer.pathname.replace(/\/index\.html$/, '/');
        const isAcademicReferrer = ['/pages/college.html', '/pages/year.html', '/pages/subject.html'].includes(referrerPath) || referrerPath.endsWith('/pages/college.html') || referrerPath.endsWith('/pages/year.html') || referrerPath.endsWith('/pages/subject.html');
        const isSamePage = referrerPath === currentPath;
        if (isAcademicReferrer && !isSamePage) {
          window.history.back();
          return;
        }
      }
      if (path.endsWith('/subject.html')) {
        redirect('dashboard.html');
        return;
      }
      if (path.endsWith('/year.html')) {
        redirect('pages/college.html');
        return;
      }
      redirect('dashboard.html');
    });
  });
}

function bindTheme() {
  document.documentElement.dataset.theme = storage.get('supernova-theme') || 'dark';
  if (document.body.dataset.adminRole && !document.querySelector('[data-theme-toggle]')) {
    const button = document.createElement('button');
    button.className = 'icon-button';
    button.type = 'button';
    button.dataset.themeToggle = 'true';
    button.setAttribute('aria-label', 'Toggle theme');
    button.title = 'Toggle theme';
    button.textContent = '◐';
    (document.querySelector('.site-header .header-actions') || document.querySelector('.site-header'))?.append(button);
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(button => button.addEventListener('click', () => { const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = next; storage.set('supernova-theme', next); }));
}

async function request(action, payload = {}, options = {}) {
  if (!API_URL) throw Object.assign(new Error('The API is not configured.'), { code: 'API_NOT_CONFIGURED' });
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 30000;
  const timeout = timeoutMs > 0 ? window.setTimeout(() => controller.abort(), timeoutMs) : undefined;
  let response;
  try {
    response = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8', ...(options.headers || {}) }, body: JSON.stringify({ action, payload, sessionToken: options.sessionToken === undefined ? sessionToken() : options.sessionToken }), signal: controller.signal });
  } catch (error) {
    if (error.name === 'AbortError') throw Object.assign(new Error('The request timed out. Please try again.'), { code: 'REQUEST_TIMEOUT' });
    throw Object.assign(new Error('The network request failed. Please try again.'), { code: 'NETWORK_ERROR' });
  } finally { if (timeout) window.clearTimeout(timeout); }
  let result;
  try { result = await response.json(); } catch (error) { throw Object.assign(new Error('The API returned an invalid response.'), { code: 'INVALID_API_RESPONSE' }); }
  if (!result.ok) { const error = Object.assign(new Error(result.error?.message || 'Request failed'), { code: result.error?.code || 'REQUEST_FAILED' }); if (error.code === 'UNAUTHORIZED' || error.code === 'SESSION_EXPIRED') storage.remove('supernova-session'); throw error; }
  return result.data;
}

function showMessage(form, error) {
  const message = form.querySelector('.form-message');
  if (!message) return;
  const messages = { API_NOT_CONFIGURED: 'The API is not configured.', NAME_EXISTS: 'An account already exists with this name.', PASSWORD_MISMATCH: 'Passwords do not match.', INVALID_CREDENTIALS: 'The phone number or password is incorrect.', PHONE_EXISTS: 'An account already exists for this phone number.', RATE_LIMITED: 'Too many attempts. Try again later.', SESSION_EXPIRED: 'Your session has expired. Please log in again.', INVALID_RECOVERY: 'The recovery code is invalid or expired.', WEAK_PASSWORD: 'Use 10+ characters with upper, lower, number, and special character.', INVALID_SCOPE: 'Choose a valid college and academic year.', INVALID_SPECIALIZATION: 'Please choose a valid specialization for this year.' };
  message.textContent = messages[error.code] || error.message || 'Something went wrong. Please try again.';
  message.className = 'form-message is-error';
}

function setSubmitLoading(button, loading, label) {
  if (!button) return;
  if (loading) {
    button.dataset.idleLabel = button.innerHTML;
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.textContent = label;
    return;
  }
  button.innerHTML = button.dataset.idleLabel || button.innerHTML;
  button.removeAttribute('aria-busy');
  delete button.dataset.idleLabel;
  button.disabled = false;
}

function redirect(file) { window.location.href = rootFile(file); }

function isAuthenticationFailure(error) {
  return ['UNAUTHORIZED', 'SESSION_EXPIRED'].includes(error?.code);
}

function favoriteKey(contentType, contentId) {
  return `${String(contentType || '').trim().toLowerCase()}:${String(contentId || '').trim()}`;
}

function favoriteLabel(button, favorited) {
  button.textContent = favorited ? 'Favorited' : 'Favorite';
  button.dataset.favorited = favorited ? 'true' : 'false';
  button.setAttribute('aria-pressed', String(favorited));
}

function bindMobileNavigation() {
  const header = document.querySelector('.site-header');
  const navigation = header?.querySelector('.nav-links');
  const actions = header?.querySelector('.header-actions');
  if (!header || !navigation || !actions || header.querySelector('[data-mobile-menu-toggle]')) return;

  const style = document.createElement('style');
  style.textContent = '@media(max-width:820px){.site-header.has-mobile-menu{position:relative}.site-header.has-mobile-menu .header-actions>a,.site-header.has-mobile-menu .header-actions>.button-ghost{display:none}.site-header.has-mobile-menu .mobile-menu{position:absolute;z-index:5;top:68px;left:0;right:0;display:none;gap:4px;padding:8px;border:1px solid var(--line);border-radius:14px;background:var(--surface-strong);box-shadow:var(--shadow);backdrop-filter:blur(18px)}.site-header.has-mobile-menu .mobile-menu.is-open{display:grid}.site-header.has-mobile-menu .mobile-menu a,.site-header.has-mobile-menu .mobile-menu button{width:100%;justify-content:flex-start;padding:12px 14px;border:0;border-radius:9px;background:transparent;color:var(--ink);font:600 .86rem var(--body);text-align:left;cursor:pointer}.site-header.has-mobile-menu .mobile-menu a:hover,.site-header.has-mobile-menu .mobile-menu button:hover{background:var(--surface)}.site-header.has-mobile-menu .mobile-menu-toggle{display:grid;place-items:center;width:42px;height:42px;padding:0;border:1px solid var(--line);border-radius:12px;background:transparent;color:var(--ink);font-size:1.2rem;cursor:pointer}}@media(min-width:821px){.mobile-menu-toggle,.mobile-menu{display:none!important}}';
  document.head.append(style);

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.setAttribute('data-mobile-menu', 'true');
  [...navigation.querySelectorAll('a'), ...actions.querySelectorAll('a')].forEach(link => {
    const item = document.createElement('a');
    item.href = link.href;
    item.textContent = link.textContent.trim();
    if (link.getAttribute('aria-current')) item.setAttribute('aria-current', link.getAttribute('aria-current'));
    menu.append(item);
  });
  const logout = actions.querySelector('[data-logout]');
  if (logout) {
    const item = document.createElement('button');
    item.type = 'button';
    item.textContent = logout.textContent.trim();
    item.addEventListener('click', () => logout.click());
    menu.append(item);
  }
  if (!menu.children.length) return;

  header.classList.add('has-mobile-menu');
  const toggle = document.createElement('button');
  toggle.className = 'mobile-menu-toggle';
  toggle.type = 'button';
  toggle.dataset.mobileMenuToggle = 'true';
  toggle.setAttribute('aria-label', 'Open navigation menu');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
  actions.append(toggle);
  header.append(menu);

  const closeMenu = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    toggle.textContent = '☰';
  };
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    toggle.textContent = isOpen ? '×' : '☰';
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => { if (!header.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
}

function bindFavoritesNavigation() {
  const navigation = document.querySelector('[aria-label="Dashboard navigation"]');
  if (!navigation || navigation.querySelector('a[href="pages/favorites.html"]')) return;
  const link = document.createElement('a');
  link.href = 'pages/favorites.html';
  link.textContent = 'Favorites';
  navigation.append(link);
}

async function guardStudentPage() {
  try {
    const data = await getAuthenticatedProfile();
    if (!data?.user || data.user.role !== 'student') return redirectByRole(data?.user);
  } catch (error) {
    if (isAuthenticationFailure(error)) return clearAuthAndRedirect();
    authPromise = undefined;
    return redirect('login.html');
  }
}

function normalizeYearName(value) {
  const text = String(value || '').trim();
  if (!text) return '';
  const lowered = text.toLowerCase();
  if (lowered.includes('first') || lowered.includes('year 1') || lowered.includes('year1')) return 'First Year';
  if (lowered.includes('second') || lowered.includes('year 2') || lowered.includes('year2')) return 'Second Year';
  if (lowered.includes('third') || lowered.includes('year 3') || lowered.includes('year3')) return 'Third Year';
  return text;
}

function requiresSpecializationForYear(value) {
  const yearName = normalizeYearName(value);
  return /third year|year 3|3rd/i.test(yearName);
}

function toggleSpecializationField() {
  const yearSelect = document.querySelector('#year');
  const specializationField = document.querySelector('#specialization-field');
  const specializationSelect = document.querySelector('#specialization');
  if (!yearSelect || !specializationField || !specializationSelect) return;
  const selectedYear = yearSelect.options[yearSelect.selectedIndex]?.text || '';
  const shouldShow = requiresSpecializationForYear(selectedYear);
  specializationField.hidden = !shouldShow;
  specializationSelect.required = shouldShow;
  specializationSelect.value = shouldShow ? specializationSelect.value || '' : '';
}

async function loadRegistrationOptions() {
  const collegeSelect = document.querySelector('#college');
  const yearSelect = document.querySelector('#year');
  if (!collegeSelect || !yearSelect) return;
  try {
    const colleges = await request('colleges.list', {}, { sessionToken: '' });
    collegeSelect.innerHTML = '<option value="">Choose your college</option>';
    colleges.forEach(college => collegeSelect.add(new Option(college.nameEn, college.id)));
    collegeSelect.addEventListener('change', async () => {
      yearSelect.innerHTML = '<option value="">Choose your year</option>';
      if (!collegeSelect.value) return;
      try {
        const years = await request('years.list', { collegeId: collegeSelect.value }, { sessionToken: '' });
        years.forEach(year => yearSelect.add(new Option(year.nameEn, year.id)));
        toggleSpecializationField();
      } catch (error) {
        yearSelect.innerHTML = '<option value="">Unable to load years</option>';
      }
    });
    yearSelect.addEventListener('change', toggleSpecializationField);
  } catch (error) { collegeSelect.innerHTML = '<option value="">Unable to load colleges</option>'; }
}

function showRecoveryCode(data) {
  const message = document.querySelector('[data-recovery-message]') || document.querySelector('.form-message');
  if (!message || !data?.recoveryCode) throw Object.assign(new Error('The account was created, but the recovery code was not returned. Please contact support before retrying.'), { code: 'REGISTRATION_RESPONSE_INVALID' });
  message.className = 'form-message';
  const displayStartedAt = Date.now();
  const update = () => {
    const secondsRemaining = Math.max(0, Math.ceil((20000 - (Date.now() - displayStartedAt)) / 1000));
    if (!secondsRemaining) {
      message.textContent = '';
      redirectByRole(data.user);
      return;
    }
    message.textContent = `Recovery code: ${data.recoveryCode}. Store it safely. Hidden in ${secondsRemaining} seconds.`;
    window.setTimeout(update, Math.min(1000, 20000 - (Date.now() - displayStartedAt)));
  };
  update();
}

function bindAuthForms() {
  document.querySelectorAll('[data-auth-form]').forEach(form => form.addEventListener('submit', async event => {
    event.preventDefault();
    const submit = form.querySelector('button[type="submit"]');
    const values = Object.fromEntries(new FormData(form));
    if (form.dataset.authForm === 'register' && !form.dataset.registrationId) form.dataset.registrationId = crypto.randomUUID();
    setSubmitLoading(submit, true, form.dataset.authForm === 'register' ? 'Creating...' : form.dataset.authForm === 'login' ? 'Logging in...' : 'Working...');
    try {
      if (form.dataset.authForm === 'register') {
        values.collegeId = values.collegeId || values.college;
        values.yearId = values.yearId || values.year;
        delete values.college;
        delete values.year;
        const yearSelect = form.querySelector('#year');
        const selectedYear = yearSelect?.options[yearSelect.selectedIndex]?.text || '';
        if (requiresSpecializationForYear(selectedYear)) {
          if (!values.specialization) throw Object.assign(new Error('Please choose a specialization for this year.'), { code: 'INVALID_SPECIALIZATION' });
          values.specialization = String(values.specialization).trim();
        } else {
          values.specialization = null;
        }
      }
      const action = form.dataset.authForm === 'login' ? 'auth.login' : form.dataset.authForm === 'register' ? 'auth.register' : 'auth.recover';
      const formMessage = form.querySelector('.form-message');
      if (formMessage) formMessage.textContent = '';
      if (action === 'auth.register' && values.password !== values.confirmPassword) throw Object.assign(new Error('Passwords do not match.'), { code: 'PASSWORD_MISMATCH' });
      if (action === 'auth.recover' && values.password !== values.confirmPassword) throw Object.assign(new Error('Passwords do not match.'), { code: 'PASSWORD_MISMATCH' });
      if (action === 'auth.recover') values.newPassword = values.password;
      if (action === 'auth.register') values.registrationId = form.dataset.registrationId;
      const data = await request(action, values, { sessionToken: '' });
      if (data.sessionToken) {
        storage.set('supernova-session', data.sessionToken);
        authPromise = undefined;
      }
      if (action === 'auth.register') showRecoveryCode(data);
      else if (action === 'auth.login') await redirectByRole(data.user);
      else { const message = form.querySelector('.form-message'); message.className = 'form-message'; message.textContent = 'Password reset successfully. You can log in now.'; }
    } catch (error) { showMessage(form, error); } finally { setSubmitLoading(submit, false); }
  }));
}

function formatDashboardDate() {
  const date = new Date();
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const monthDay = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  return { weekday, monthDay };
}

function setDashboardDate() {
  const strong = document.querySelector('.date-card strong');
  if (!strong) return;
  const date = formatDashboardDate();
  strong.innerHTML = `${escapeHtml(date.weekday)}<br>${escapeHtml(date.monthDay)}`;
}

function logDashboardError(stage, error, details = {}) {
  const log = ['REQUEST_TIMEOUT', 'NETWORK_ERROR', 'INVALID_API_RESPONSE'].includes(error?.code) ? console.warn : console.error;
  log(`[Dashboard] ${stage} failed`, { code: error?.code || 'UNKNOWN', message: error?.message || String(error), ...details });
}

async function dashboardRequest(stage, action, payload = {}) {
  try {
    const data = await request(action, payload);
    console.debug(`[Dashboard] ${stage} succeeded`, { action, data });
    return data;
  } catch (error) {
    if (!isAuthenticationFailure(error)) logDashboardError(stage, error, { action, payload });
    throw error;
  }
}

async function loadDashboard() {
  const welcome = document.querySelector('.dashboard-welcome h1');
  const subjectGrid = document.querySelector('[data-subject-grid]');
  const continueCard = document.querySelector('.continue-card');
  const rhythmCard = document.querySelector('.rhythm-card');
  if (!welcome) return;
  setDashboardDate();
  try {
    const profile = await getAuthenticatedProfile();
    const user = profile?.user;
    if (!user || !user.collegeId || !user.yearId) {
      throw Object.assign(new Error('The authenticated user is missing collegeId or yearId.'), { code: 'INVALID_USER_SCOPE' });
    }
    welcome.innerHTML = `Welcome back,<br><em>${escapeHtml(user.displayName || user.fullName)}.</em>`;
    if (continueCard) continueCard.hidden = true;
    if (rhythmCard) rhythmCard.hidden = true;
    const subjectsRequest = dashboardRequest('subjects.list', 'subjects.list');
    void loadAnnouncements();
    let subjects;
    try {
      subjects = await subjectsRequest;
    } catch (error) {
      if (isAuthenticationFailure(error)) return clearAuthAndRedirect();
      logDashboardError('subjects', error);
      if (subjectGrid) subjectGrid.innerHTML = `<p class="hero-text">${escapeHtml(error?.message || 'Unable to load subjects from the API.')}</p><button class="button button-primary" data-retry-subjects>Retry subjects</button>`;
      subjectGrid?.querySelector('[data-retry-subjects]')?.addEventListener('click', () => loadDashboard(), { once: true });
      return;
    }
    if (!subjectGrid) return;
    if (!Array.isArray(subjects)) {
      throw Object.assign(new Error('The subjects.list response was not an array.'), { code: 'INVALID_SUBJECTS_RESPONSE' });
    }
    if (!subjects.length) {
      subjectGrid.innerHTML = '<p class="hero-text">No subjects found for your current college and year.</p>';
      return;
    }
    subjectGrid.innerHTML = subjects.map((subject, index) => `
      <a class="subject-card" href="${rootFile(`pages/subject.html?subjectId=${encodeURIComponent(subject.id)}`)}">
        <span>${String(index + 1).padStart(2, '0')}</span>
        <strong>${escapeHtml(subject.nameEn || subject.nameAr || 'Untitled subject')}</strong>
        <small>${subject.specialization ? escapeHtml(subject.specialization) : 'General subject'}</small>
        <b>↗</b>
      </a>
    `).join('');
  } catch (error) {
    if (!isAuthenticationFailure(error)) logDashboardError('dashboard', error);
    if (isAuthenticationFailure(error)) return clearAuthAndRedirect();
    if (welcome) welcome.innerHTML = 'Unable to load your dashboard.';
    authPromise = undefined;
    const message = document.querySelector('.hero-text');
    if (message) message.textContent = 'Unable to load your learning data. Please try again.';
    const grid = document.querySelector('[data-subject-grid]');
    if (grid) grid.innerHTML = '<p class="hero-text">Unable to load subjects from the API.</p>';
    if (continueCard) continueCard.hidden = true;
    if (rhythmCard) rhythmCard.hidden = true;
  }
}

function setupSearch() {
  const main = document.querySelector('[data-page="dashboard"] .dashboard-main');
  if (!main || main.querySelector('[data-search-form]')) return;
  const panel = document.createElement('section');
  panel.className = 'dashboard-card search-panel';
  panel.innerHTML = '<form class="auth-form" data-search-form><label for="globalSearch">Search your learning space</label><input id="globalSearch" name="query" minlength="2" placeholder="Search subjects, topics, or resources"><button class="button button-primary" type="submit">Search ↗</button></form><div class="resource-list" data-search-results></div>';
  main.insertBefore(panel, main.querySelector('.dashboard-grid'));
  panel.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault();
    const query = new FormData(event.target).get('query');
    const target = panel.querySelector('[data-search-results]');
    if (!String(query || '').trim()) {
      target.innerHTML = '<p class="hero-text">Please enter a search term.</p>';
      return;
    }
    target.innerHTML = '';
    try {
      const results = await request('search.query', { query: String(query).trim() });
      if (!results || !results.length) {
        target.innerHTML = '<p class="hero-text">No subjects found.</p>';
        return;
      }
      target.innerHTML = results.map(item => `<article class="resource-row"><span class="resource-type">RESULT</span><div><strong>${escapeHtml(item.title || item.nameEn || 'Subject')}</strong><small>${escapeHtml(item.description || item.body || '')}</small></div></article>`).join('');
    } catch (error) {
      target.innerHTML = `<p class="hero-text">${escapeHtml(error?.message || 'Search error. Please try again.')}</p>`;
    }
  });
}

async function loadAnnouncements() {
  const target = document.querySelector('[data-announcements]') || document.querySelector('[data-page="dashboard"] .resource-list');
  if (!target) return;
  try {
    const announcements = await dashboardRequest('announcements.list', 'announcements.list');
    if (!Array.isArray(announcements)) throw Object.assign(new Error('The announcements.list response was not an array.'), { code: 'INVALID_ANNOUNCEMENTS_RESPONSE' });
    target.innerHTML = announcements.length ? announcements.map(item => `<article class="resource-row"><span class="resource-type">INFO</span><div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.body || '')}</small></div></article>`).join('') : '<p class="hero-text">No announcements available.</p>';
  } catch (error) {
    if (isAuthenticationFailure(error)) return clearAuthAndRedirect();
    target.innerHTML = `<p class="hero-text">${escapeHtml(error?.message || 'Unable to load announcements.')}</p>`;
  }
}

async function loadProfile() {
  const heading = document.querySelector('main h1');
  if (!heading || !window.location.pathname.endsWith('/profile.html')) return;
  try {
    const user = (await getAuthenticatedProfile()).user;
    heading.innerHTML = `${escapeHtml(user.displayName || user.fullName)}<br><em>${escapeHtml(user.role)}.</em>`;
    const values = document.querySelectorAll('.profile-card strong');
    if (values[0]) values[0].textContent = user.collegeId;
    if (values[1]) values[1].textContent = user.yearId;
  } catch (error) { if (isAuthenticationFailure(error)) return clearAuthAndRedirect(); authPromise = undefined; }
}


 
async function loadAcademicPage() {
  try {
    const profile = (await getAuthenticatedProfile()).user;
    const cards = document.querySelectorAll('.subject-card');
    if (window.location.pathname.endsWith('/college.html')) {
      const years = await request('years.list', { collegeId: profile.collegeId });
      cards.forEach(card => { card.hidden = true; });
      const grid = document.querySelector('.subject-grid');
      if (!years.length) { if (grid) grid.innerHTML = '<p class="hero-text">No academic years available yet.</p>'; return; }
      years.forEach((year, index) => { const card = cards[index]; if (!card) return; card.hidden = false; card.href = rootFile(`pages/year.html?yearId=${encodeURIComponent(year.id)}&collegeId=${encodeURIComponent(profile.collegeId)}`); const title = card.querySelector('strong'); if (title) title.textContent = year.nameEn; });
    }
    if (window.location.pathname.endsWith('/year.html')) {
      const yearId = new URLSearchParams(window.location.search).get('yearId') || profile.yearId;
      const subjects = await request('subjects.list', { collegeId: profile.collegeId, yearId });
      cards.forEach(card => { card.hidden = true; });
      const grid = document.querySelector('.subject-grid');
      if (!subjects.length) { if (grid) grid.innerHTML = '<p class="hero-text">No subjects available for this academic year yet.</p>'; return; }
      subjects.forEach((subject, index) => { const card = cards[index]; if (!card) return; card.hidden = false; card.href = rootFile(`pages/subject.html?subjectId=${encodeURIComponent(subject.id)}&yearId=${encodeURIComponent(yearId)}&from=year`); const title = card.querySelector('strong'); if (title) title.textContent = subject.nameEn; });
    }
  } catch (error) {
    if (isAuthenticationFailure(error)) return clearAuthAndRedirect();
    const grid = document.querySelector('.subject-grid');
    if (grid) grid.innerHTML = '<p class="hero-text">No academic data available yet.</p>';
  }
}

async function loadSubjectContent(subjectId, list) {
  try {
    const contentRequest = dashboardRequest('content.list', 'content.list', { subjectId });
    const favoritesRequest = request('favorites.list');
    const content = await contentRequest;
    if (!Array.isArray(content)) throw Object.assign(new Error('The content.list response was not an array.'), { code: 'INVALID_CONTENT_RESPONSE' });
    const favoriteKeys = new Set();
    try {
      const favorites = await favoritesRequest;
      favorites.forEach(item => favoriteKeys.add(favoriteKey(item.contentType, item.contentId)));
    } catch (error) {
      if (isAuthenticationFailure(error)) return redirect('login.html');
    }
    list.innerHTML = content.length ? content.map(item => {
      const youtubeUrl = String(item.youtubeUrl || '');
      const playlistId = youtubeUrl.match(/[?&]list=([^&]+)/)?.[1] || item.youtubePlaylistId || (/^PL[A-Za-z0-9_-]{6,}$/.test(String(item.youtubeVideoId || '').trim()) ? String(item.youtubeVideoId).trim() : '');
      const rawContentType = String(item.contentType || '').trim().toLowerCase();
      const contentType = rawContentType === 'pdf' || item.driveFileId || item.driveUrl || item.driveItemType ? 'pdf' : rawContentType === 'youtube' || item.youtubeVideoId || item.youtubeUrl || item.youtubeItemType ? 'youtube' : 'announcement';
      const driveItemType = String(item.driveItemType || 'file').trim().toLowerCase() === 'folder' ? 'folder' : 'file';
      const youtubeItemType = contentType === 'youtube' && playlistId && !youtubeUrl.match(/[?&]v=[A-Za-z0-9_-]{6,}/) ? 'playlist' : String(item.youtubeItemType || 'video').trim().toLowerCase();
      const isFavorited = favoriteKeys.has(favoriteKey(contentType, item.id));
      const itemLabel = contentType === 'youtube' ? (youtubeItemType === 'playlist' ? 'PLAYLIST' : 'VIDEO') : contentType === 'pdf' ? 'PDF' : 'NOTE';
      return `<article class="resource-row"><span class="resource-type">${itemLabel}</span><div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.description || item.body || '')}</small></div><button class="button button-ghost" data-content-id="${escapeHtml(item.id)}" data-content-type="${contentType}" data-content-url="${escapeHtml(item.youtubeUrl || item.driveUrl || '')}" data-youtube-item-type="${escapeHtml(youtubeItemType)}" data-youtube-video-id="${escapeHtml(item.youtubeVideoId || '')}" data-youtube-playlist-id="${escapeHtml(playlistId)}" data-drive-item-type="${driveItemType}" data-drive-file-id="${escapeHtml(item.driveFileId || '')}">Open ↗</button><button class="button button-ghost" type="button" data-favorite-id="${escapeHtml(item.id)}" data-favorite-type="${contentType}" data-favorited="${isFavorited ? 'true' : 'false'}" aria-pressed="${isFavorited ? 'true' : 'false'}">${isFavorited ? 'Favorited' : 'Favorite'}</button></article>`;
    }).join('') : '<p class="hero-text">No content available yet.</p>';
    list.querySelectorAll('[data-content-id]').forEach(progress => progress.addEventListener('click', async () => {
      try {
        const viewer = document.createElement('div');
        const frame = document.createElement('iframe');
        viewer.className = 'content-viewer';
        frame.title = 'Content viewer';
        frame.style.cssText = 'width:100%;min-height:420px;border:0;margin-bottom:16px;display:block;overflow:visible;';
        if (progress.dataset.contentType === 'youtube') {
          const playlistId = progress.dataset.contentUrl.match(/[?&]list=([^&]+)/)?.[1] || progress.dataset.youtubePlaylistId;
          const videoId = progress.dataset.contentUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/)?.[1] || progress.dataset.youtubeVideoId;
          const itemType = String(progress.dataset.youtubeItemType || (playlistId ? 'playlist' : 'video')).trim().toLowerCase();
          const isPlaceholder = value => !value || /^REPLACE_WITH_/i.test(value);
          const source = itemType === 'playlist' && !isPlaceholder(playlistId) ? `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(playlistId)}` : itemType === 'video' && !isPlaceholder(videoId) ? `https://www.youtube.com/embed/${encodeURIComponent(videoId)}` : '';
          if (!source) {
            viewer.textContent = 'This YouTube item is not configured with a valid ID yet.';
          } else {
            frame.src = source;
          }
          frame.setAttribute('allowfullscreen', 'true');
          frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen');
          frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        } else if (progress.dataset.contentType === 'pdf' && String(progress.dataset.driveItemType || 'file').toLowerCase() === 'folder') {
          viewer.textContent = 'This PDF folder must be expanded into PDF files before it can be previewed.';
        } else if (progress.dataset.contentType === 'pdf' && (progress.dataset.contentUrl || progress.dataset.driveFileId)) {
          frame.src = progress.dataset.driveFileId ? `https://drive.google.com/file/d/${encodeURIComponent(progress.dataset.driveFileId)}/preview` : progress.dataset.contentUrl;
        }
        if (frame.src) viewer.append(frame);
        list.querySelector('[data-content-viewer]')?.remove();
        viewer.dataset.contentViewer = 'true';
        list.prepend(viewer);
        await request('progress.record', { contentType: progress.dataset.contentType, contentId: progress.dataset.contentId, progressPercent: 100 });
      } catch (error) {
        if (isAuthenticationFailure(error)) return redirect('login.html');
        const message = document.createElement('p');
        message.className = 'form-message is-error';
        message.textContent = 'That action could not be completed. Please try again.';
        list.prepend(message);
      }
    }));
    list.querySelectorAll('[data-favorite-id]').forEach(favorite => favorite.addEventListener('click', async () => {
      try {
        const result = await request('favorites.toggle', { contentType: favorite.dataset.favoriteType, contentId: favorite.dataset.favoriteId });
        favoriteLabel(favorite, Boolean(result.favorite));
      } catch (error) {
        if (isAuthenticationFailure(error)) return redirect('login.html');
        const message = document.createElement('p');
        message.className = 'form-message is-error';
        message.textContent = 'That action could not be completed. Please try again.';
        list.prepend(message);
      }
    }));
  } catch (error) {
    if (isAuthenticationFailure(error)) return redirect('login.html');
    logDashboardError('content', error, { subjectId });
    list.innerHTML = `<p class="hero-text">${escapeHtml(error?.message || 'Materials are temporarily unavailable.')}</p><button class="button button-primary" data-retry-content>Retry materials</button>`;
    list.querySelector('[data-retry-content]').addEventListener('click', () => loadSubjectContent(subjectId, list), { once: true });
  }
}

async function loadFavoritesPage() {
  const list = document.querySelector('[data-favorites-list]');
  if (!list) return;
  try {
    const favorites = await request('favorites.list');
    if (!Array.isArray(favorites) || !favorites.length) {
      list.innerHTML = '<p class="hero-text">No favorites saved yet.</p>';
      return;
    }
    const items = await Promise.all(favorites.map(async favorite => {
      try {
        const content = await request('content.get', { contentType: favorite.contentType, contentId: favorite.contentId });
        return { favorite, content };
      } catch (error) {
        if (isAuthenticationFailure(error)) throw error;
        return null;
      }
    }));
    const visibleItems = items.filter(Boolean);
    list.innerHTML = visibleItems.length ? visibleItems.map(({ favorite, content }) => {
      const contentType = String(favorite.contentType || content.contentType || '').trim().toLowerCase();
      const label = contentType === 'youtube' ? 'VIDEO' : contentType === 'pdf' ? 'PDF' : 'NOTE';
      return `<article class="resource-row" data-favorite-row="${escapeHtml(favoriteKey(favorite.contentType, favorite.contentId))}"><span class="resource-type">${label}</span><div><strong>${escapeHtml(content.title || 'Untitled resource')}</strong><small>${escapeHtml(content.description || content.body || '')}</small></div><a class="button button-ghost" href="${rootFile(`pages/subject.html?subjectId=${encodeURIComponent(content.subjectId || '')}`)}">Open ↗</a><button class="button button-ghost" type="button" data-favorite-id="${escapeHtml(favorite.contentId)}" data-favorite-type="${escapeHtml(favorite.contentType)}" data-favorited="true" aria-pressed="true">Favorited</button></article>`;
    }).join('') : '<p class="hero-text">No favorites available.</p>';
    list.querySelectorAll('[data-favorite-id]').forEach(button => button.addEventListener('click', async () => {
      try {
        const result = await request('favorites.toggle', { contentType: button.dataset.favoriteType, contentId: button.dataset.favoriteId });
        if (result.favorite) return favoriteLabel(button, true);
        button.closest('[data-favorite-row]')?.remove();
        if (!list.querySelector('[data-favorite-row]')) list.innerHTML = '<p class="hero-text">No favorites saved yet.</p>';
      } catch (error) {
        if (isAuthenticationFailure(error)) return redirect('login.html');
        const message = document.createElement('p');
        message.className = 'form-message is-error';
        message.textContent = error.message || 'That action could not be completed. Please try again.';
        list.prepend(message);
      }
    }));
  } catch (error) {
    if (isAuthenticationFailure(error)) return redirect('login.html');
    list.innerHTML = `<p class="hero-text">${escapeHtml(error.message || 'Favorites are temporarily unavailable.')}</p>`;
  }
}

async function loadSubject() {
  const subjectId = new URLSearchParams(window.location.search).get('subjectId');
  const list = document.querySelector('.resource-list');
  if (!list) return;
  if (!subjectId) {
    document.querySelector('main .eyebrow').textContent = 'SUBJECT NOT FOUND';
    document.querySelector('main h1').textContent = 'Subject not found';
    document.querySelector('main > .hero-text').textContent = 'Choose a subject from an academic year.';
    list.innerHTML = '';
    return;
  }
  try {
    const contentPromise = loadSubjectContent(subjectId, list);
    const subject = await dashboardRequest('subjects.get', 'subjects.get', { subjectId });
    if (!subject || subject.id !== subjectId) throw Object.assign(new Error('The subjects.get response did not match the requested subjectId.'), { code: 'INVALID_SUBJECT_RESPONSE' });
    const eyebrow = document.querySelector('main .eyebrow');
    const heading = document.querySelector('main h1');
    const description = document.querySelector('main > .hero-text');
    if (eyebrow) eyebrow.textContent = [subject.collegeId, subject.yearId].filter(Boolean).join(' · ');
    if (heading) heading.textContent = subject.nameEn || subject.nameAr || '';
    if (description) description.textContent = subject.descriptionEn || subject.descriptionAr || '';
    void contentPromise;
  } catch (error) {
    if (!isAuthenticationFailure(error)) logDashboardError('subject', error, { subjectId });
    if (isAuthenticationFailure(error)) return redirect('login.html');
    if (error?.code === 'NOT_FOUND') {
      document.querySelector('main .eyebrow').textContent = 'SUBJECT NOT FOUND';
      document.querySelector('main h1').textContent = 'Subject not found';
      document.querySelector('main > .hero-text').textContent = 'This subject is not available.';
      list.innerHTML = '';
      return;
    }
    list.innerHTML = `<p class="hero-text">${escapeHtml(error?.message || 'Unable to load this subject from the API.')}</p><button class="button button-primary" data-retry-subject>Retry</button>`;
    list.querySelector('[data-retry-subject]').addEventListener('click', () => loadSubject(), { once: true });
  }
}

function roleHome(role) {
  return { super_admin: 'admin/super-admin-dashboard.html', admin: 'admin/admin-dashboard.html', moderator: 'admin/moderator-dashboard.html', student: 'dashboard.html' }[role];
}

async function redirectByRole(user) {
  const destination = roleHome(user?.role);
  if (!destination) {
    storage.remove('supernova-session');
    redirect('login.html');
    return;
  }
  redirect(destination);
}

async function guardAdminPage() {
  try {
    const data = await getAuthenticatedProfile();
    const user = data?.user;
    const requiredRole = document.body.dataset.adminRole;
    if (!user || !requiredRole || user.role !== requiredRole) return redirectByRole(user);
    await renderAdminTools(user, new Set(Array.isArray(data.permissions) ? data.permissions : []));
  } catch (error) {
    if (isAuthenticationFailure(error)) return clearAuthAndRedirect();
    authPromise = undefined;
    redirect('login.html');
  }
}

async function renderAdminTools(user, permissions) {
  const main = document.querySelector('main');
  if (!main || main.querySelector('[data-admin-tools]')) return;
  const tools = document.createElement('section');
  tools.dataset.adminTools = 'true';
  tools.className = 'dashboard-card admin-tools';
  const headings = { super_admin: ['Platform overview', 'Users & access', 'Academic structure', 'Content operations', 'Security & system'], admin: ['Scope overview', 'Students', 'Academic structure', 'Content'], moderator: ['Moderation overview', 'Allowed content'] };
  const sections = headings[user.role] || [];
  tools.innerHTML = `<div class="card-heading"><span class="section-kicker">${escapeHtml(user.role.replace('_', ' ').toUpperCase())}</span><span class="small-label">Verified API workspace</span></div><div class="admin-overview" data-admin-overview><p class="hero-text">No overview data is available yet.</p></div><nav class="admin-sections" aria-label="Administration sections">${sections.map((section, index) => `<a href="#admin-section-${index}" class="button button-ghost">${escapeHtml(section)}</a>`).join('')}</nav><div class="admin-panels" data-admin-panels></div><div class="admin-output" data-admin-output role="status" aria-live="polite"></div>`;
  main.append(tools);
    await buildAdminWorkspace(tools, user, permissions);
}

async function buildAdminWorkspace(tools, user, permissions) {
  const overview = tools.querySelector('[data-admin-overview]');
  const panels = tools.querySelector('[data-admin-panels]');
  const actions = {
    users: ['admin.users.list', 'Students in scope', 'manage_students'],
    colleges: ['colleges.list', 'View colleges', 'manage_colleges'],
    years: ['years.list', 'View academic years', 'manage_years'],
    health: ['admin.health.check', 'System health', 'view_health'],
    audit: ['admin.audit.list', 'Audit logs', 'view_audit'],
    export: ['admin.export', 'Data export', 'export_data']
  };
  const operations = {
    'create-college': ['admin.colleges.create', 'Create college', 'manage_colleges', ['nameEn', 'nameAr']],
    'create-year': ['admin.years.create', 'Create academic year', 'manage_years', ['collegeId', 'nameEn', 'nameAr']],
    'create-subject': ['admin.subjects.create', 'Create subject', 'manage_subjects', ['collegeId', 'yearId', 'nameEn', 'nameAr', 'specialization']],
    'create-content': ['content.create', 'Create content item', 'manage_content', ['contentType', 'subjectId', 'title', 'description', 'youtubeUrl', 'youtubeItemType', 'driveFileId', 'driveItemType', 'driveUrl']],
    role: ['admin.users.update', 'Change user role or status', 'manage_roles', ['userId', 'role', 'status', 'collegeId', 'yearId']],
    permission: ['admin.permissions.assign', 'Assign user permission', 'manage_permissions', ['userId', 'permission', 'enabled']],
    settings: ['admin.settings.update', 'Update setting', 'manage_settings', ['key', 'value']],
    flags: ['admin.flags.update', 'Update feature flag', 'manage_flags', ['key', 'enabled']]
  };
  const allowed = Object.entries(actions).filter(([, [, , permission]]) => permissions.has(permission));
  const results = {};
  await Promise.all(allowed.map(async ([key, [action]]) => {
    try {
      const payload = key === 'years' ? { collegeId: user.collegeId } : {};
      results[key] = await request(action, payload);
    } catch (error) {
      if (isAuthenticationFailure(error)) throw error;
      results[key] = { error: error.message || 'Unavailable' };
    }
  }));
  const cards = [];
  if (results.users && !results.users.error) cards.push(['Users in scope', results.users.length]);
  if (results.colleges && !results.colleges.error) cards.push(['Colleges', results.colleges.length]);
  if (results.years && !results.years.error) cards.push(['Academic years', results.years.length]);
  if (results.health && !results.health.error) cards.push(['Health checks', results.health.checks?.length || 0]);
  overview.innerHTML = cards.length ? `<div class="admin-stat-grid">${cards.map(([label, value]) => `<article class="admin-stat"><span class="small-label">${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></article>`).join('')}</div>` : '<p class="hero-text">No overview data is available for this account.</p>';
  const groups = user.role === 'super_admin' ? [
    ['admin-section-0', 'Platform overview', ['health']], ['admin-section-1', 'Users & access', ['users']], ['admin-section-2', 'Academic structure', ['colleges', 'years']], ['admin-section-3', 'Content operations', []], ['admin-section-4', 'Security & system', ['audit', 'export']]
  ] : user.role === 'admin' ? [['admin-section-0', 'Scope overview', ['users', 'years']], ['admin-section-1', 'Students', ['users']], ['admin-section-2', 'Academic structure', ['years']], ['admin-section-3', 'Content', []]] : [['admin-section-0', 'Moderation overview', []], ['admin-section-1', 'Allowed content', []]];
  const operationGroups = user.role === 'super_admin' ? { 'admin-section-1': ['role', 'permission'], 'admin-section-2': ['create-college', 'create-year', 'create-subject'], 'admin-section-3': ['create-content'], 'admin-section-4': ['settings', 'flags'] } : user.role === 'admin' ? { 'admin-section-2': ['create-year', 'create-subject'], 'admin-section-3': ['create-content'] } : { 'admin-section-1': ['create-content'] };
  panels.innerHTML = groups.map(([id, title, keys]) => `<section id="${id}" class="admin-panel"><div class="card-heading"><h2>${escapeHtml(title)}</h2><span class="small-label">${keys.length ? 'Live API data' : 'Permission-gated actions'}</span></div><div class="admin-actions">${keys.map(key => { const [, label, permission] = actions[key]; return `<button class="button button-ghost" data-admin-action="${key}">${escapeHtml(label)}</button>`; }).join('')}${(operationGroups[id] || []).filter(key => permissions.has(operations[key][2])).map(key => `<button class="button button-ghost" data-admin-operation="${key}">${escapeHtml(operations[key][1])}</button>`).join('')}</div><div class="admin-panel-output" data-output-for="${id}">${keys.map(key => results[key]?.error ? `<p class="form-message is-error">${escapeHtml(results[key].error)}</p>` : key === 'health' || key === 'audit' ? `<pre>${escapeHtml(JSON.stringify(results[key], null, 2))}</pre>` : key === 'export' ? '<p class="hero-text">Export is available on request.</p>' : `<p class="hero-text">${escapeHtml(String(results[key]?.length ?? 'Not available'))} records returned.</p>`).join('')}</div></section>`).join('');
  tools.addEventListener('click', async event => {
    const operation = event.target.closest('[data-admin-operation]');
    if (operation) {
      const spec = operations[operation.dataset.adminOperation];
      const output = operation.closest('.admin-panel').querySelector('.admin-panel-output');
      output.innerHTML = `<form class="auth-form admin-form" data-admin-operation-form="${operation.dataset.adminOperation}">${spec[3].map(name => `<label>${escapeHtml(name)}<input name="${name}" required></label>`).join('')}<button class="button button-primary" type="submit">Submit</button></form>`;
      return;
    }
    const button = event.target.closest('[data-admin-action]');
    if (!button) return;
    const output = button.closest('.admin-panel')?.querySelector('.admin-panel-output') || tools.querySelector('[data-admin-output]');
    const action = actions[button.dataset.adminAction]?.[0];
    output.textContent = '';
    try {
      const payload = button.dataset.adminAction === 'years' ? { collegeId: user.collegeId } : {};
      output.textContent = JSON.stringify(await request(action, payload), null, 2);
    } catch (error) { output.textContent = error.message || 'Something went wrong.'; }
  });
  tools.addEventListener('submit', async event => {
    const form = event.target.closest('[data-admin-operation-form]');
    if (!form) return;
    event.preventDefault();
    const spec = operations[form.dataset.adminOperationForm];
    const payload = Object.fromEntries(new FormData(form));
    if (payload.enabled !== undefined) payload.enabled = payload.enabled === 'true';
    if (payload.contentType === 'youtube' && !payload.youtubeUrl) delete payload.driveFileId;
    if (payload.contentType === 'pdf' && !payload.driveFileId) delete payload.youtubeUrl;
    const output = form.parentElement;
    output.textContent = '';
    try { output.textContent = JSON.stringify(await request(spec[0], payload), null, 2); } catch (error) { output.textContent = error.message || 'Something went wrong.'; }
  });
}

function escapeHtml(value) { return String(value == null ? '' : value).replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character])); }
function bindLogout() {
  document.querySelector('[data-logout]')?.addEventListener('click', () => {
    const token = sessionToken();
    storage.remove('supernova-session');
    redirect('login.html');
    if (!token || !navigator.sendBeacon) return;
    const body = JSON.stringify({ action: 'auth.logout', payload: {}, sessionToken: token });
    navigator.sendBeacon(API_URL, new Blob([body], { type: 'text/plain;charset=utf-8' }));
  });
}

applyEnglish();
bindTheme();
bindAuthForms();
bindLogout();
if (document.querySelector('#college')) loadRegistrationOptions();
if (document.body.dataset.page === 'dashboard') { setupSearch(); loadDashboard(); }
if (document.querySelector('.resource-list') && new URLSearchParams(window.location.search).has('subjectId')) loadSubject();
if (window.location.pathname.endsWith('/profile.html')) loadProfile();
if (window.location.pathname.endsWith('/favorites.html')) {
  if (!sessionToken()) redirect('login.html');
  else guardStudentPage().then(loadFavoritesPage);
}
if (window.location.pathname.endsWith('/college.html') || window.location.pathname.endsWith('/year.html')) loadAcademicPage();
if (['dashboard.html', 'profile.html', 'settings.html', 'college.html', 'year.html', 'subject.html'].some(file => window.location.pathname.endsWith('/' + file))) guardStudentPage();
if (window.location.pathname.includes('/admin/')) guardAdminPage();
if (document.body.dataset.page === 'dashboard') bindFavoritesNavigation();
bindMobileNavigation();
bindBackNavigation();