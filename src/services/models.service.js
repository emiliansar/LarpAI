import { api } from './api';

class ModelsService {
    async getModels() {
        const { data: res } = await api.get('/models');
        return res;
    }
}

export const modelsService = new ModelsService();