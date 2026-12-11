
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

// Store the CSRF token in memory.
let csrfToken = null;
let csrfRequest = null;

// Obtain the CSRF token from Django.
async function ensureCSRFToken() {
  if (csrfToken) return csrfToken;

  if (!csrfRequest) {
    csrfRequest = api
      .get("/api/auth/csrf/")
      .then((response) => {
        csrfToken = response.data.csrfToken;

        if (!csrfToken) {
          throw new Error("Django did not return a CSRF token.");
        }

        return csrfToken;
      })
      .finally(() => {
        csrfRequest = null;
      });
  }

  return csrfRequest;
}

// Attach CSRF token to unsafe requests.
api.interceptors.request.use(async (config) => {
  const method = (config.method || "get").toLowerCase();

  const unsafeMethods = ["post", "put", "patch", "delete"];

  if (unsafeMethods.includes(method)) {
    const token = await ensureCSRFToken();

    config.headers = config.headers || {};
    config.headers["X-CSRFToken"] = token;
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

// Handle expired access tokens.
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
