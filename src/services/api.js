import axios from "axios";

const api = axios.create({
    baseURL: "https://resback.sampaarsh.cloud/",
    headers: {"Content-Type": "application/json"},
});

api.interceptors.response.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;