import axios from "axios";

interface ChatResponse {
    success: boolean;
    answer: string;
}

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const sendMessage = async (
    message: string
): Promise<ChatResponse> => {

    const response = await api.post<ChatResponse>("/chat", {
        message
    });

    return response.data;
};