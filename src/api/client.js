
import axios from "axios";

const api = axios.create({
  // Local backend for development and testing
  baseURL: "http://localhost:8080/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Read CSRF token from browser cookie
const getCsrfToken = () => {
  const csrfCookie = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith("XSRF-TOKEN="));

  return csrfCookie
    ? decodeURIComponent(csrfCookie.substring("XSRF-TOKEN=".length))
    : null;
};

// Attach JWT and CSRF tokens
api.interceptors.request.use(async (config) => {
  // Attach JWT
  const token = sessionStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Attach CSRF token for state-changing requests
  const method = config.method?.toLowerCase();

  if (["post", "put", "patch", "delete"].includes(method)) {
    let csrfToken = getCsrfToken();

    // Fetch a fresh CSRF token if the cookie is missing
    if (!csrfToken) {
      await api.get("/csrf");
      csrfToken = getCsrfToken();
    }

    if (csrfToken) {
      config.headers["X-XSRF-TOKEN"] = csrfToken;
    }
  }

  return config;
});

export default api;
