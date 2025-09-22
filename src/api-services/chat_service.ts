import { apiClient } from './api_client';

export interface Chat {
  user_prompt: string;
  ai_response: string;
  id?: number;
  session_id?: number;
}
export interface ChatRequest {
  user_prompt: string;
  session_id?: number;
}

class ChatService {
  getAllChats() {
    const controller = new AbortController();

    const response = apiClient.get<Chat[]>('/chats/', {
      signal: controller.signal,
    });
    const cancel = () => controller.abort();
    return { response, cancel };
  }
  setChat(chat: ChatRequest) {
    return apiClient.post<Chat>('/chats/', chat);
  }
}

export default new ChatService();
