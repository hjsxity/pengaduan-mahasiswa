// src/services/api.js
// GANTI SELURUH ISI FILE INI

import axios from 'axios';

// Ganti URL ini jika backend Anda berjalan di port lain.
// Contoh umum:
// http://localhost:5000/api
// http://localhost:3000/api
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Otomatis kirim token jika sudah login
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;