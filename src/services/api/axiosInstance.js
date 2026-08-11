// Axios Instance — Centralized API connection configuration
// Interceptors for auth tokens and error logging

import axios from "axios";


const apiClient = axios.create({
  // URL from .env (fallback to MockAPI)
  baseURL:
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    "https://6a7b10648c69b3eb4a17d744.mockapi.io/api/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {

    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(
      `📤 [API Request] ${config.method?.toUpperCase()} -> ${config.url}`,
    );
    return config;
  },
  (error) => {
    console.error("❌ [Request Error]", error);
    return Promise.reject(error);
  },
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log(
      `📥 [API Response] Status: ${response.status} (${response.config.url})`,
    );
    return response;
  },
  (error) => {
    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        console.warn("⚠️ Token tidak valid / kadaluarsa.");
        localStorage.removeItem("auth_token");
      } else if (status === 404) {
        console.error("🔍 Data tidak ditemukan (404).");
      } else if (status >= 500) {
        console.error("🔥 Terjadi kendala pada server (500).");
      }
    } else {
      console.error("🌐 Masalah Jaringan: Periksa koneksi internet Anda.");
    }
    return Promise.reject(error);
  },
);

export default apiClient;
