import axios from 'axios';
import { publicApi } from './api';

class AuthService {
    async signin(data) {
        console.log("Login вызван");

        const { data: res } = await publicApi.post('/auth/signin', data);
        return res;
    }

    async register(data) {
        console.log("Register вызван");

        const { data: res } = await publicApi.post('/auth/register', data);
        return res;
    }

    async refresh() {
        console.log("Refresh вызван");

        const refresh_token = localStorage.getItem("refresh_token");

        const { data } = await publicApi.post('/auth/refresh', {}, {
            'headers': {
                'Authorization': `Bearer ${refresh_token}`
            }
        });

        return data;
    }
}

export const authService = new AuthService();