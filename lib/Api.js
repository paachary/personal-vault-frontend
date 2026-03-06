import axios from "axios";

const API_SERVER_NAME = process.env.NEXT_PUBLIC_BACKEND_SERVER_NAME;
const API_SERVER_PORT = process.env.NEXT_PUBLIC_BACKEND_SERVER_PORT;

const createApiClient = (token = null) => {
    const apiClient = axios.create({
        baseURL: `http://${API_SERVER_NAME}:${API_SERVER_PORT}`,
        timeout: 10000,
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            withCredentials: "true",
        },
    });

    if (token && token.length > 0) {
        apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }

    return apiClient;
};

export default createApiClient;
