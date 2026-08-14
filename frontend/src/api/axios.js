import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:5000/api/v1",

    headers: {
        "Content-Type": "application/json",
    },
});


api.interceptors.request.use(
    (config) => {

        const token =
            localStorage.getItem("access_token");

        console.log(
            "========== AXIOS REQUEST =========="
        );

        console.log(
            "URL:",
            config.baseURL + config.url
        );

        console.log(
            "TOKEN EXISTS:",
            !!token
        );

        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;

        }

        return config;
    },

    (error) => {

        return Promise.reject(error);

    }
);


api.interceptors.response.use(

    (response) => {

        console.log(
            "========== AXIOS RESPONSE =========="
        );

        console.log(
            "STATUS:",
            response.status
        );

        console.log(
            "DATA:",
            response.data
        );

        return response;

    },

    (error) => {

        console.error(
            "========== AXIOS ERROR =========="
        );

        console.error(
            "STATUS:",
            error.response?.status
        );

        console.error(
            "DATA:",
            error.response?.data
        );

        console.error(
            "MESSAGE:",
            error.message
        );

        return Promise.reject(error);

    }
);


export default api;