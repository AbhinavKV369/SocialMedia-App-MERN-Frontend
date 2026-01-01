import axios from "axios";

const baseURL = import.meta.env.VITE_CLIENT_BASE_URL;

const axiosInstance = axios.create({
  baseURL,
  withCredentials: true, 
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
