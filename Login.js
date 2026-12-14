const USERS_KEY = 'netarchive_users';
const SESSION_KEY = 'netarchive_current_user';
const HOME_PAGE_URL = 'homepage.html';

const DEMO_ACCOUNT = {
  username: 'ArchiveGuest',
  email: 'guest@netarchive.org',
  password: 'NetArchive2026'
};

function validEmail(addr) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr);
}

function readUsers() {
  try {
    const data = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeUsers(list) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage errors
  }
}

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(user, persistent = true) {
  const payload = JSON.stringify(user);
  try {
    if (persistent) {
      localStorage.setItem(SESSION_KEY, payload);
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

function togglePw(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input || !btnEl) return;

  const reveal = input.type === 'password';
  input.type = reveal ? 'text' : 'password';

  const openSvg = btnEl.querySelector('.icon-eye');
  const closedSvg = btnEl.querySelector('.icon-eye-off');
  if (openSvg) openSvg.hidden = reveal;
  if (closedSvg) closedSvg.hidden = !reveal;

  btnEl.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
}

function resetPwIcons() {
  ['loginPassword', 'regPassword', 'regConfirm'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.type = 'password';
  });

  document.querySelectorAll('.eye-btn').forEach(btn => {
    const openSvg = btn.querySelector('.icon-eye');
    const closedSvg = btn.querySelector('.icon-eye-off');
    if (openSvg) openSvg.hidden = false;
    if (closedSvg) closedSvg.hidden = true;
    btn.setAttribute('aria-label', 'Show password');
  });
}

function markField(inputId, errId, message) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errId);
  if (!input || !errEl) return false;

  if (message) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    errEl.textContent = message;
    return false;
  }

  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
  errEl.textContent = '';
  return true;
}

function clearMessages() {
  document.querySelectorAll('.login-panel input').forEach(inp => {
    if (inp.type !== 'checkbox') {
      inp.classList.remove('is-invalid', 'is-valid');
    }
  });
  document.querySelectorAll('.err-msg, .banner-msg').forEach(el => {
    el.textContent = '';
    el.classList.remove('is-success');
  });
  resetPwIcons();
}

function setMode(mode) {
  const isLogin = mode === 'login';
  document.getElementById('tabLoginBtn')?.classList.toggle('is-active', isLogin);
  document.getElementById('tabLoginBtn')?.setAttribute('aria-selected', String(isLogin));

  document.getElementById('tabRegisterBtn')?.classList.toggle('is-active', !isLogin);
  document.getElementById('tabRegisterBtn')?.setAttribute('aria-selected', String(!isLogin));

  const loginForm = document.getElementById('loginForm');
  const regForm = document.getElementById('registerForm');
  if (loginForm) loginForm.hidden = !isLogin;
  if (regForm) regForm.hidden = isLogin;

  const title = document.getElementById('authCardTitle');
  const sub = document.getElementById('authCardSub');
  if (title) title.textContent = isLogin ? 'Login' : 'Register';
  if (sub) {
    sub.textContent = isLogin
      ? 'Enter your email and password to continue.'
      : 'Create an account to save your NetArchive session.';
  }

  clearMessages();
}

function updateSessionUI() {
  const session = readSession();
  const signedInBox = document.getElementById('signedInBox');
  const formsContainer = document.getElementById('authFormsContainer');
  const headerArea = document.getElementById('headerAuthArea');

  if (session && session.username) {
    if (signedInBox) signedInBox.hidden = false;
    if (formsContainer) formsContainer.hidden = true;
    const titleEl = document.getElementById('signedInTitle');
    const emailEl = document.getElementById('signedInEmail');
    if (titleEl) titleEl.textContent = `Hi, ${session.username}`;
    if (emailEl) emailEl.textContent = session.email || '';

    if (headerArea) {
      headerArea.innerHTML = `
        <span style="font-size:0.85rem;font-weight:600;">Hi, ${session.username}</span>
        <a href="${HOME_PAGE_URL}" class="btn-solid">Home</a>
      `;
    }
  } else {
    if (signedInBox) signedInBox.hidden = true;
    if (formsContainer) formsContainer.hidden = false;
    if (headerArea) {
      headerArea.innerHTML = `<a href="${HOME_PAGE_URL}" class="btn-outline">← Back to Home</a>`;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const existingUsers = readUsers();
  if (!existingUsers.some(u => u.email.toLowerCase() === DEMO_ACCOUNT.email)) {
    existingUsers.push({ ...DEMO_ACCOUNT });
    writeUsers(existingUsers);
  }

  updateSessionUI();

  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'register') {
    setMode('register');
  }

  document.getElementById('tabLoginBtn')?.addEventListener('click', () => setMode('login'));
  document.getElementById('tabRegisterBtn')?.addEventListener('click', () => setMode('register'));

  document.getElementById('fillDemoAccountBtn')?.addEventListener('click', () => {
    const emailInp = document.getElementById('loginEmail');
    const pwInp = document.getElementById('loginPassword');
    if (emailInp) emailInp.value = DEMO_ACCOUNT.email;
    if (pwInp) pwInp.value = DEMO_ACCOUNT.password;
    clearMessages();
  });

  document.getElementById('signOutBtn')?.addEventListener('click', () => {
    clearSession();
    updateSessionUI();
    setMode('login');
  });

  document.getElementById('loginForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const email = (document.getElementById('loginEmail')?.value || '').trim().toLowerCase();
    const password = document.getElementById('loginPassword')?.value || '';
    const staySignedIn = Boolean(document.getElementById('staySignedIn')?.checked);
    const banner = document.getElementById('loginBanner');

    if (banner) {
      banner.textContent = '';
      banner.classList.remove('is-success');
    }

    const okEmail = markField(
      'loginEmail',
      'loginEmailErr',
      !validEmail(email) ? 'Please enter a valid email address.' : ''
    );
    const okPw = markField(
      'loginPassword',
      'loginPasswordErr',
      password.length < 6 ? 'Password must be at least 6 characters.' : ''
    );

    if (!okEmail || !okPw) return;

    const users = readUsers();
    const found = users.find(u => u.email.trim().toLowerCase() === email && u.password === password);

    if (!found) {
      if (banner) {
        banner.textContent = 'Invalid email or password. Try again or switch to Register.';
      }
      return;
    }

    saveSession({ username: found.username, email: found.email }, staySignedIn);
    if (banner) {
      banner.textContent = `Signed in as ${found.username}. Redirecting...`;
      banner.classList.add('is-success');
    }

    setTimeout(() => {
      window.location.href = HOME_PAGE_URL;
    }, 500);
  });

  document.getElementById('registerForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const username = (document.getElementById('regUsername')?.value || '').trim();
    const email = (document.getElementById('regEmail')?.value || '').trim().toLowerCase();
    const password = document.getElementById('regPassword')?.value || '';
    const confirm = document.getElementById('regConfirm')?.value || '';
    const banner = document.getElementById('registerBanner');

    if (banner) {
      banner.textContent = '';
      banner.classList.remove('is-success');
    }

    const users = readUsers();
    const taken = users.some(u => u.email.trim().toLowerCase() === email);
    const strong = password.length >= 8 && /\d/.test(password);

    const okUser = markField(
      'regUsername',
      'regUsernameErr',
      username.length < 3 ? 'Username must be at least 3 characters.' : ''
    );
    const okEmail = markField(
      'regEmail',
      'regEmailErr',
      !validEmail(email)
        ? 'Please enter a valid email address.'
        : taken
          ? 'An account with this email already exists.'
          : ''
    );
    const okPw = markField(
      'regPassword',
      'regPasswordErr',
      !strong ? 'Use at least 8 characters and at least 1 number.' : ''
    );
    const okConfirm = markField(
      'regConfirm',
      'regConfirmErr',
      !confirm || confirm !== password ? 'Passwords do not match.' : ''
    );

    if (!okUser || !okEmail || !okPw || !okConfirm) return;

    users.push({ username, email, password });
    writeUsers(users);
    saveSession({ username, email }, true);

    if (banner) {
      banner.textContent = `Account created for ${username}. Redirecting...`;
      banner.classList.add('is-success');
    }

    setTimeout(() => {
      window.location.href = HOME_PAGE_URL;
    }, 550);
  });
});