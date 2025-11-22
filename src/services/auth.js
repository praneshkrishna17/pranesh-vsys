// src/services/auth.js
import API from './api';

const ACCESS_KEY = 'access';
const REFRESH_KEY = 'refresh';

export function setTokens({ access, refresh }) {
  if (access) localStorage.setItem(ACCESS_KEY, access);
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY);
}

export function logout() {
  clearTokens();
}

// -----------------------------
// LOGIN → /api/user/login/
// -----------------------------
export async function login(credentials) {
  const resp = await API.post('user/login/', credentials);

  if (resp.data.tokens) {
    setTokens(resp.data.tokens);
  }
  return resp.data;
}

// -----------------------------
// REGISTER → /api/user/register/
// -----------------------------
export async function register(payload) {
  const resp = await API.post('user/register/', payload);

  if (resp.data.tokens) {
    setTokens(resp.data.tokens);
  }
  return resp.data;
}

// -----------------------------
// REFRESH TOKEN → /api/auth/token/refresh/
// -----------------------------
export async function refreshAccessIfNeeded() {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error("No refresh token");

  const resp = await API.post('auth/token/refresh/', { refresh });

  if (resp.data.access) {
    localStorage.setItem(ACCESS_KEY, resp.data.access);
  }

  return resp.data.access;
}

// -----------------------------
// AUTH CHECK
// -----------------------------
export function isAuthenticated() {
  return !!getAccessToken();
}
