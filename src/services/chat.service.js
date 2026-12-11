import { api } from './api';

class ChatService {
    async getChats() {
        console.log("getChats вызван");

        const { data: res } = await api.get('/chat/all');

        return res;
    }
}

export const chatService = new ChatService();