import axios from "axios";
import { rootApiUrl } from "../environment/Environment";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
// Create an instance of Axios with custom configuration (optional)
// 
const api = axios.create({
  baseURL: rootApiUrl,
  timeout: 10000, // Request timeout in milliseconds
});

// Add a request interceptor
api.interceptors.request.use(
  (config) => {
    // You can modify the request config here, such as adding headers
    // For example, adding an authentication token if you have one:
    const accessToken = AsyncStorage.getItem("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    config.headers["Content-Type"] = "application/json";
    return config;
  },
  (error) => {
    // Handle request errors here
    return Promise.reject(error);
  }
);

// Add a response interceptor
api.interceptors.response.use(
  (response) => {
    // You can modify the response data here
    console.log("response",response)
    return response;
  },
  (error) => {
    if (error.response.status === 401) {
        const navigation = useNavigation();
        navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
       }
    return Promise.reject(error);
  }
);

export default api;
