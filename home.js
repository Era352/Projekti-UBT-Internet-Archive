const USERS_KEY = 'netarchive_users';
const SESSION_KEY = 'netarchive_current_user';

function filterGallery(era, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
  if (btn) btn.classList.add('is-active');

  document.querySelectorAll('.gallery-item').forEach(item => {
    const itemEra = item.dataset.era || item.dataset.group;
    item.style.display = (era === 'all' || itemEra === era) ? 'flex' : 'none';
  });
}

function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input || !btnEl) return;

  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';

  const openIcon = btnEl.querySelector('.eye-open');
  const closedIcon = btnEl.querySelector('.eye-closed');
  if (openIcon) openIcon.hidden = isHidden;
  if (closedIcon) closedIcon.hidden = !isHidden;

  btnEl.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
}

function resetPasswordFields() {
  ['loginPassword', 'regPassword', 'regConfirm'].forEach(id => {
    const inp = document.getElementById(id);
    if (inp) inp.type = 'password';
  });

  document.querySelectorAll('.pw-eye-btn').forEach(btn => {
    const openIcon = btn.querySelector('.eye-open');
    const closedIcon = btn.querySelector('.eye-closed');
    if (openIcon) openIcon.hidden = false;
    if (closedIcon) closedIcon.hidden = true;
    btn.setAttribute('aria-label', 'Show password');
  });
}

function openAuth(mode) {
  switchAuthMode(mode);
  document.getElementById('authModal')?.classList.add('is-open');
}

function closeAuth(e, force = false) {
  if (force || e.target.id === 'authModal') {
    resetPasswordFields();
    document.getElementById('authModal')?.classList.remove('is-open');
  }
}

function switchAuthMode(mode) {
  const isLogin = mode === 'Login';
  document.getElementById('tabLogin').classList.toggle('is-active', isLogin);
  document.getElementById('tabRegister').classList.toggle('is-active', !isLogin);

  document.getElementById('loginForm').hidden = !isLogin;
  document.getElementById('registerForm').hidden = isLogin;

  document.getElementById('authHeading').textContent = isLogin ? 'Welcome back' : 'Create an account';
  document.getElementById('authSub').textContent = isLogin
    ? 'Sign in to access your saved NetArchive session.'
    : 'Register to bookmark eras across 1991 – Today.';

  resetPasswordFields();
  clearValidationStates();
}

function setFieldState(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errorId);
  if (!input || !errEl) return false;

  if (message) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    errEl.textContent = message;
    return false;
  } else {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    errEl.textContent = '';
    return true;
  }
}

function clearValidationStates() {
  document.querySelectorAll('.modal-box input').forEach(inp => {
    inp.classList.remove('is-invalid', 'is-valid');
  });
  document.querySelectorAll('.field-error, .form-banner-error').forEach(el => {
    el.textContent = '';
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function renderSignedInUser(username) {
  const authArea = document.getElementById('authArea');
  if (!authArea) return;
  authArea.innerHTML = `
    <div class="user-pill">
      <span>Hi, ${username}</span>
      <button type="button" class="btn-outline" onclick="logoutUser()">Logout</button>
    </div>
  `;
}

function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  const authArea = document.getElementById('authArea');
  if (!authArea) return;
  authArea.innerHTML = `
    <button type="button" class="btn-outline" onclick="openAuth('Login')">Login</button>
    <button type="button" class="btn-solid" onclick="openAuth('Register')">Register</button>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');

  registerForm?.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    const vName = setFieldState(
      'regName',
      'regNameErr',
      username.length < 3 ? 'Username must be at least 3 characters.' : ''
    );

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const emailTaken = users.some(u => u.email === email);

    const vEmail = setFieldState(
      'regEmail',
      'regEmailErr',
      !isValidEmail(email)
        ? 'Please enter a valid email address.'
        : emailTaken
          ? 'An account with this email already exists.'
          : ''
    );

    const strongPass = password.length >= 8 && /\d/.test(password);
    const vPass = setFieldState(
      'regPassword',
      'regPasswordErr',
      !strongPass ? 'Use at least 8 characters including 1 number.' : ''
    );

    const vConfirm = setFieldState(
      'regConfirm',
      'regConfirmErr',
      confirm !== password || !confirm ? 'Passwords do not match.' : ''
    );

    if (vName && vEmail && vPass && vConfirm) {
      users.push({ username, email, password });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      localStorage.setItem(SESSION_KEY, JSON.stringify({ username, email }));
      renderSignedInUser(username);
      e.target.reset();
      closeAuth(e, true);
    }
  });

  loginForm?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const banner = document.getElementById('loginBannerErr');
    banner.textContent = '';

    const vEmail = setFieldState(
      'loginEmail',
      'loginEmailErr',
      !isValidEmail(email) ? 'Please enter a valid email address.' : ''
    );

    const vPass = setFieldState(
      'loginPassword',
      'loginPasswordErr',
      password.length < 6 ? 'Password must be at least 6 characters.' : ''
    );

    if (!vEmail || !vPass) return;

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const matched = users.find(u => u.email === email && u.password === password);

    if (matched) {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ username: matched.username, email: matched.email }));
      renderSignedInUser(matched.username);
      e.target.reset();
      closeAuth(e, true);
    } else if (users.length === 0) {
      const fallbackName = email.split('@')[0];
      localStorage.setItem(SESSION_KEY, JSON.stringify({ username: fallbackName, email }));
      renderSignedInUser(fallbackName);
      e.target.reset();
      closeAuth(e, true);
    } else {
      banner.textContent = 'Incorrect email or password. Try again or switch to Register.';
    }
  });

  const savedSession = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  if (savedSession && savedSession.username) {
    renderSignedInUser(savedSession.username);
  }
});