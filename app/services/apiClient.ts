import axios from "axios";
import TokenService from "./TokenService";

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

const defaultOptions = {
  baseURL: baseURL + "/api",
  headers: {
    "Content-Type": "application/json",
  },
};

const apiClient = axios.create(defaultOptions);

export const setupInterceptors = () => {
  apiClient.interceptors.request.use(
    (config) => {
      const token = TokenService.getToken();
      if (token) {
        config.headers["Authorization"] = "Bearer " + token;
      }
      return config;
    },
    (err) => {
      return Promise.reject(err);
    }
  );

  apiClient.interceptors.response.use(
    (config) => {
      return config;
    },
    (err) => {
      if (err.status === 401) {
        TokenService.removeSession();
        window.location.reload();
      }
      return Promise.reject(err);
    }
  );
};

setupInterceptors();

export default apiClient;
