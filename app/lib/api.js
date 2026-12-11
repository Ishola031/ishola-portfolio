
import axios from "axios";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Read the CSRF token from the browser cookie.
function getCSRFToken() {
  if (typeof document === "undefined") return null;

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith("csrftoken="));

  return cookie ? decodeURIComponent(cookie.split("=")[1]) : null;
}

// Obtain a CSRF cookie before making unsafe requests.
let csrfRequest = null;

async function ensureCSRFToken() {
  if (getCSRFToken()) return;

  if (!csrfRequest) {
    csrfRequest = api
      .get("/api/auth/csrf/")
      .finally(() => {
        csrfRequest = null;
      });
  }

  await csrfRequest;
}

// Attach CSRF token to POST, PUT, PATCH and DELETE.
api.interceptors.request.use(async (config) => {
  const method = (config.method || "get").toLowerCase();

  const unsafeMethods = ["post", "put", "patch", "delete"];

  if (unsafeMethods.includes(method)) {
    await ensureCSRFToken();

    const csrfToken = getCSRFToken();

    if (csrfToken) {
      config.headers["X-CSRFToken"] = csrfToken;
    }
  }

  return config;
});

// Automatically refresh expired access tokens.
let isRefreshing = false;
let failedQueue = [];

function processQueue(error = null) {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve();
    }
  });

  failedQueue = [];
}

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const url = originalRequest.url || "";

    const excludedUrls = [
      "/api/auth/login/",
      "/api/auth/logout/",
      "/api/auth/token/refresh/",
      "/api/auth/csrf/",
    ];

    if (
      originalRequest._retry ||
      excludedUrls.some((path) => url.includes(path))
    ) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(() => api(originalRequest));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      await api.post("/api/auth/token/refresh/");

      processQueue();
      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError);
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
