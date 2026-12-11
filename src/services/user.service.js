import { api } from './api';

class UserService {
    async getUser() {
        console.log("getUser вызван");

        const { data: res } = await api.get("/user");
        return res;
    }

    async updateUser(data) {
        console.log("userUpdate вызван");

        const { data: res } = await api.post('/user/update', data);
        return res;
    }

    async deleteUser() {
        console.log("deleteUpdate вызван");

        const { data: res } = await api.delete('/user/delete');
        return res;
    }
}

export const userService = new UserService();