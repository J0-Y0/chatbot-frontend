import axios from "axios";
export const apiClient = axios.create({
    baseURL: "http://localhost:8000/chatbot",
    headers: {
        "Content-Type": "application/json",
    },
});

