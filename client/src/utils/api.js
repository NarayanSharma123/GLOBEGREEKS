import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL}`,
});

// request interceptor → token automatically add
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// response interceptor → token expire handle
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const token = localStorage.getItem("jwt");

      const publicPages = [
        "/",
        "/blogs",
        "/about",
        "/contact",
        "/search",
        "/privacy-policy",
        "/terms-conditions",
        "/help-center",
        "/user/login",
        "/user/signup",
      ];

      const currentPath = window.location.pathname;

      const isPublicPage = publicPages.some(
        (path) =>
          currentPath === path ||
          (path !== "/" && currentPath.startsWith(path + "/")),
      );

      if (token && !isPublicPage) {
        localStorage.removeItem("jwt");
        window.location.href = "/user/login";
      }
    }

    return Promise.reject(error);
  },
);

export default api;
