import axios from "./axiosInstance";

export const register = (payload) => axios.post("/auth/register", payload);
export const verifyOtp = (payload) => axios.post("/auth/verify-otp", payload);
export const login = (payload) => axios.post("/auth/login", payload);
export const refreshToken = () => axios.post("/auth/refresh");
export const logout = () => axios.post("/auth/logout");
export const forgotPassword = (payload) =>axios.post("/auth/forgot-password", payload);
export const resetPassword = (payload) => axios.post("/auth/reset-password", payload);
