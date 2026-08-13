import api from "./axios";

export const loginUser = async (username, password) => {
    const response = await api.post("/auth/login", {
        username,
        password,
    });

    return response.data;
};

export const getCurrentUser = async () => {
    const response = await api.get("/auth/me");

    return response.data;
};

export const logoutUser = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
};