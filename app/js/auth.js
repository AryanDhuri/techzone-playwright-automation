/**
 * User Authentication Module (Register, Login, Logout via localStorage).
 * Uses novalidate forms so inline errors are consistent across browsers.
 */
import { getUsers, saveUsers, getSessionUser, saveSessionUser } from './storage.js';
import { escapeHTML, showToast, syncBackdrop } from './ui.js';

let authListeners = [];

export function onAuthChange(fn) {
  authListeners.push(fn);
}

function notifyAuthChange() {
  const user = getSessionUser();
  renderNavbarAuth(user);
  authListeners.forEach((fn) => fn(user));
}

export function getCurrentUser() {
  return getSessionUser();
}

export function openAuthModal(defaultTab = 'login') {
  const modal = document.getElementById('auth-modal');
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  switchAuthTab(defaultTab);
  clearAuthAlerts();
  syncBackdrop();
}

export function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  syncBackdrop();
}

function clearAuthAlerts() {
  const alertEl = document.getElementById('auth-alert');
  if (alertEl) {
    alertEl.textContent = '';
    alertEl.className = 'alert-banner error hidden';
  }
  document.querySelectorAll('#auth-modal .field-error').forEach((el) => {
    el.textContent = '';
  });
  document.querySelectorAll('#auth-modal .input').forEach((el) => {
    el.classList.remove('error');
  });
}

function showAuthAlert(message, type = 'error') {
  const alertEl = document.getElementById('auth-alert');
  if (!alertEl) return;
  alertEl.textContent = message;
  alertEl.className = `alert-banner ${type}`;
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.toggle('error', Boolean(message));
  if (error) error.textContent = message || '';
}

export function switchAuthTab(tab) {
  const loginTab = document.getElementById('tab-login');
  const registerTab = document.getElementById('tab-register');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const modalTitle = document.getElementById('auth-modal-title');

  const isLogin = tab === 'login';
  loginTab?.classList.toggle('active', isLogin);
  registerTab?.classList.toggle('active', !isLogin);
  loginForm?.classList.toggle('hidden', !isLogin);
  registerForm?.classList.toggle('hidden', isLogin);
  if (modalTitle) {
    modalTitle.textContent = isLogin ? 'Sign In to TechZone' : 'Create TechZone Account';
  }
  clearAuthAlerts();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function handleLoginSubmit(event) {
  event.preventDefault();
  clearAuthAlerts();

  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  let hasError = false;
  if (!email) {
    setFieldError('login-email', 'login-email-error', 'Email address is required.');
    hasError = true;
  } else if (!isValidEmail(email)) {
    setFieldError('login-email', 'login-email-error', 'Please enter a valid email address.');
    hasError = true;
  }

  if (!password) {
    setFieldError('login-password', 'login-password-error', 'Password is required.');
    hasError = true;
  }

  if (hasError) {
    showAuthAlert('Please fill in the required login fields.');
    return;
  }

  const users = getUsers();
  const matched = users.find(
    (u) => u.email.toLowerCase() === email && u.password === password
  );

  if (!matched) {
    showAuthAlert('Invalid email or password. Please check your credentials.');
    return;
  }

  saveSessionUser(matched);
  closeAuthModal();
  event.target.reset();
  showToast(`Welcome back, ${matched.name}!`, 'success');
  notifyAuthChange();
}

function handleRegisterSubmit(event) {
  event.preventDefault();
  clearAuthAlerts();

  const name = document.getElementById('register-name').value.trim();
  const email = document.getElementById('register-email').value.trim().toLowerCase();
  const password = document.getElementById('register-password').value;
  const confirm = document.getElementById('register-confirm').value;

  let hasError = false;
  if (!name || name.length < 2) {
    setFieldError('register-name', 'register-name-error', 'Enter your full name (min 2 characters).');
    hasError = true;
  }

  if (!email) {
    setFieldError('register-email', 'register-email-error', 'Email address is required.');
    hasError = true;
  } else if (!isValidEmail(email)) {
    setFieldError('register-email', 'register-email-error', 'Enter a valid email address.');
    hasError = true;
  }

  if (!password || password.length < 6) {
    setFieldError('register-password', 'register-password-error', 'Password must be at least 6 characters.');
    hasError = true;
  }

  if (confirm !== password) {
    setFieldError('register-confirm', 'register-confirm-error', 'Passwords do not match.');
    hasError = true;
  }

  if (hasError) {
    showAuthAlert('Please fix the highlighted fields to register.');
    return;
  }

  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === email)) {
    setFieldError('register-email', 'register-email-error', 'This email is already registered.');
    showAuthAlert('An account with this email already exists.');
    return;
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name,
    email,
    password
  };

  users.push(newUser);
  saveUsers(users);
  saveSessionUser(newUser);
  closeAuthModal();
  event.target.reset();
  showToast(`Account created! Welcome, ${newUser.name}.`, 'success');
  notifyAuthChange();
}

export function logoutUser() {
  saveSessionUser(null);
  showToast('You have been logged out.', 'info');
  notifyAuthChange();
}

export function renderNavbarAuth(user = getSessionUser()) {
  const guestArea = document.getElementById('auth-guest-area');
  const userArea = document.getElementById('auth-user-area');
  const nameEl = document.getElementById('nav-user-name');
  const avatarEl = document.getElementById('nav-user-avatar');

  if (user) {
    guestArea?.classList.add('hidden');
    userArea?.classList.remove('hidden');
    if (nameEl) nameEl.textContent = user.name.split(' ')[0];
    if (avatarEl) avatarEl.textContent = escapeHTML(user.name.charAt(0).toUpperCase());
    nameEl?.setAttribute('title', user.email);
  } else {
    guestArea?.classList.remove('hidden');
    userArea?.classList.add('hidden');
  }
}

export function initAuth() {
  // Ensure seeded demo user exists on first load
  getUsers();
  renderNavbarAuth();

  document.getElementById('open-auth-btn')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('close-auth-btn')?.addEventListener('click', closeAuthModal);
  document.getElementById('tab-login')?.addEventListener('click', () => switchAuthTab('login'));
  document.getElementById('tab-register')?.addEventListener('click', () => switchAuthTab('register'));
  document.getElementById('login-form')?.addEventListener('submit', handleLoginSubmit);
  document.getElementById('register-form')?.addEventListener('submit', handleRegisterSubmit);
  document.getElementById('logout-btn')?.addEventListener('click', logoutUser);
}
