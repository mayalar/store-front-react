import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api"
});

api.interceptors.request.use((config) => {

    const publicRoutes = [
        "/auth/login",
        "/auth/register"
    ];

    const isPublicRoute = publicRoutes.some(route =>
        config.url?.includes(route)
    );

    if (isPublicRoute) {
        return config;
    }

    const token = localStorage.getItem("token");

    if (!token) {

        if (window.location.pathname !== "/") {
            window.location.href = "/";
        }

        return Promise.reject("No token found");
    }

    config.headers.Authorization = `Bearer ${token}`;

    return config;
});

api.interceptors.response.use(

    (response) => response,

    (error) => {

        if (
            error.response?.status === 401 ||
            error.response?.status === 403
        ) {

            localStorage.removeItem("token");

            if (window.location.pathname !== "/") {
                window.location.href = "/";
            }
        }

        return Promise.reject(error);
    }
);

export default api;