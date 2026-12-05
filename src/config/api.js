const defaultApiUrl = import.meta.env.DEV
  ? "http://localhost:5000"
  : "https://aibackend-la7w.onrender.com";
const configuredApiUrl = import.meta.env.VITE_API_URL || defaultApiUrl;

export const API_BASE_URL = configuredApiUrl.replace(/\/+$/, "");
