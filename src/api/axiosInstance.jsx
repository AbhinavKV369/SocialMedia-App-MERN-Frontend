import axios from "axios";

const baseURL = import.meta.env.VITE_CLIENT_BASE_URL || "";

const axiosInstance = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// We'll attach Authorization header per-request by a request interceptor
export const attachTokenToRequest = (getAccessToken) => {
  axiosInstance.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
};

// Response interceptor to handle 401 -> attempt single refresh and retry
export const setupRefreshInterceptor = (getAccessToken, setAccessToken, tryRefresh) => {
  axiosInstance.interceptors.response.use(
    (res) => res,
    async (error) => {
      const originalRequest = error.config;
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        // try refresh token using provided tryRefresh
        const newToken = await tryRefresh();
        if (newToken) {
          setAccessToken(newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
        }
      }
      return Promise.reject(error);
    }
  );
};

export default axiosInstance;
