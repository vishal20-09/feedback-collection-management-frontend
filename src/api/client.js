
import axios from "axios";

const api = axios.create({
  baseURL: "https://feedback-collection-management-backend.onrender.com/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  const token = sessionStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const method = config.method?.toLowerCase();

  if (["post", "put", "patch", "delete"].includes(method)) {
    const csrfResponse = await api.get("/csrf");

    config.headers["X-XSRF-TOKEN"] = csrfResponse.data.token;
  }

  return config;
});

export default api;
