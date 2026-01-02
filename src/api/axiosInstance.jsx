import axios from "axios";

const baseURL = import.meta.env.VITE_CLIENT_BASE_URL;

const axiosInstance = axios.create({
  baseURL,
  withCredentials: true, 
  headers: {
    "Content-Type": "application/json",
  },
});

export const attachTokenToken =(getAccessToken) =>{
  axios.interceptors.request.use((config) => {
    const token = getAccessToken();
    if(token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
}



// Add a response interceptor
axios.interceptors.response.use(function onFulfilled(response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  }, function onRejected(error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
  });


export default axiosInstance;
