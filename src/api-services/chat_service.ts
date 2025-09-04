import axios from "axios";
import { apiClient } from "./api_client";

export interface Chat{
    prompt: string;
    ai_response: string;
    chat_id: number;
    token_count: number;
    parent ?:string
}
class ChatService {
    getAllChats() {
        const controller = new AbortController()

        const response = apiClient.get<Chat[]>("/chat/", {
            signal:controller.signal
        })
        const cancel = () => controller.abort()
        return {response, cancel}   
    }
}

export default new ChatService();