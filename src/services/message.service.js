import { api } from './api';

class MsgService {
    async getMessages(chatId) {
        console.log("getMessages вызван");

        const { data: res } = await api.get('/message', {
            params: {
                chatId: chatId,
                skip: 0,
                take: 1000
            }
        });

        return res;
    }
}

export const msgService = new MsgService();