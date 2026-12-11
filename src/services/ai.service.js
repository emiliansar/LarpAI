import { api } from './api';

class AiService {
    async generate(params) {
        console.log("generate вызван");

        const { data: res } = await api.post('/ai/gen', params);
        return res;
    }
}

export const aiService = new AiService();