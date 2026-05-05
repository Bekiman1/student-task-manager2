import axios, { AxiosError, type AxiosInstance, type AxiosResponse } from "axios";

const API_URL = process.env.API_URL || "http://localhost:3001";

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for auth (prepare for future)
apiClient.interceptors.request.use(
  (config) => {
    // In the future, we can add auth token here
    // const token = localStorage.getItem("token");
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      const data = error.response.data as { message?: string; errors?: any[] };
      const message = data.message || "An unexpected error occurred";

      console.error(`API Error (${error.response.status}): ${message}`, data.errors || "");

      return Promise.reject({
        status: error.response.status,
        message,
        errors: data.errors,
      });
    } else if (error.request) {
      // The request was made but no response was received
      console.error("Network Error: No response received from server");
      return Promise.reject({
        status: 0,
        message: "Network error: No response from server",
      });
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error("Request Error:", error.message);
      return Promise.reject({
        status: 0,
        message: error.message,
      });
    }
  },
);
