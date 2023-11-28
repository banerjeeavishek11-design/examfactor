import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { refresh } from "react-native-app-auth";
import { config } from "../utils/auth.config";
// Create an instance of Axios with custom configuration (optional)
//
const api = axios.create({
  timeout: 10000, // Request timeout in milliseconds
});

// Add a request interceptor
// api.interceptors.request.use(
//   (config) => {
//     // You can modify the request config here, such as adding headers
//     // For example, adding an authentication token if you have one:
//     const accessToken = AsyncStorage.getItem("accessToken");
//     if (accessToken) {
//       config.headers.Authorization = `Bearer ${accessToken}`;
//     }
//     config.headers["Content-Type"] = "application/json";
//     return config;
//   },
//   (error) => {
//     // Handle request errors here
//     return Promise.reject(error);
//   }
// );

// Add a response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    console.log("token error", error);
    if (error.response.status === 401 && !originalRequest.retry) {
      originalRequest.retry = true;
      try {
        const refreshToken = await AsyncStorage.getItem("refreshToken");
        const result = await refresh(config, {
          refreshToken,
        });
        console.log("new token issued", result);
        await AsyncStorage.setItem("refreshToken", result.refreshToken);
        await AsyncStorage.setItem("accessToken", result.accessToken);
        // Retry the original request with the new token
        originalRequest.headers.Authorization = `Bearer ${result.accessToken}`;
        return axios(originalRequest);
      } catch (err) {
        // Handle refresh token error or redirect to login
        console.log("refresh token error", err);
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
