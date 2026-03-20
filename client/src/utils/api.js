import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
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
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("jwt");
      // window.location.href = "/user/login";
    }

    return Promise.reject(error);
  },
);

export default api;
