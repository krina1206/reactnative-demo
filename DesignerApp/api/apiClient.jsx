import axios from "axios";
import { REACT_APP_BASE_URL } from "../components/app.config";
// Note: In React Native, use AsyncStorage for token storage
// import AsyncStorage from '@react-native-async-storage/async-storage';

const axiosClient = axios.create({
    baseURL: REACT_APP_BASE_URL,
    timeout: 10000,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    }
});

axiosClient.interceptors.request.use(
    async (config) => {
        // If you use AsyncStorage, you would get the token here:
        // const token = await AsyncStorage.getItem("admin_token");
        // if (token) config.headers.token = token;

        if (config.data instanceof FormData) {
            delete config.headers["Content-Type"];
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosClient.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        let errorMessage = "Something went wrong";
        if (error.response) {
            errorMessage = error.response.data?.message || error.response.data?.error || errorMessage;
        } else if (error.request) {
            errorMessage = "No response from server. Check your connection.";
        }
        console.error("API Error:", errorMessage);
        return Promise.reject(errorMessage);
    }
);

export { axiosClient };