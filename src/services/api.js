// src/services/api.js
import axios from 'axios';
import { getAccessToken, refreshAccessIfNeeded, logout } from './auth';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
  baseURL: "http://localhost:8000/api/",

  headers: { 'Content-Type': 'application/json' },
});

// attach token if available; attempt refresh when expired (simple)
API.interceptors.request.use(async (config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// response interceptor: if 401 from expired access token, try refresh once
API.interceptors.response.use(response => response, async error => {
  const originalRequest = error.config;
  if (error.response && error.response.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;
    try {
      await refreshAccessIfNeeded();
      const token = getAccessToken();
      if (token) originalRequest.headers.Authorization = `Bearer ${token}`;
      return API(originalRequest);
    } catch (e) {
      // refresh failed -> logout
      logout();
      return Promise.reject(e);
    }
  }
  return Promise.reject(error);
});

export default API;

