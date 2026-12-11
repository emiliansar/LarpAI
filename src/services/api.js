import axios from 'axios';

const BASE_URL = '/api';

const AUTH_URLS = ['/auth/signin', '/auth/register', '/auth/refresh'];
const isAuthUrl = (url = '') => AUTH_URLS.some((u) => url.includes(u));

// ---------- хранилище токенов ----------

function saveTokens(data) {
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('refresh_token', data.refresh_token);
    localStorage.setItem('access_expired_at', String(data.access_expired_at));
    localStorage.setItem('refresh_expired_at', String(data.refresh_expired_at));
}

function clearTokens() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('access_expired_at');
    localStorage.removeItem('refresh_expired_at');
}

function hardLogout() {
    clearTokens();
    window.location.href = '/auth';
}

// ---------- нормализация ошибок ----------
// Перекладываем сообщение сервера в error.message,
// чтобы компонент читал его напрямую

function normalizeError(error) {
    if (axios.isCancel(error)) {
        error.message = 'Запрос отменён';
        error.statusCode = null;
        return error;
    }

    const response = error.response;

    // Ответ пришёл — берём текст из тела NestJS
    if (response) {
        const data = response.data;
        const serverMessage = data?.message;

        if (Array.isArray(serverMessage)) {
            // ValidationPipe отдаёт массив строк
            error.message = serverMessage.join('\n');
        } else if (typeof serverMessage === 'string' && serverMessage.trim()) {
            error.message = serverMessage;
        } else if (typeof data === 'string' && data.trim()) {
            error.message = data;
        } else {
            error.message = `Ошибка сервера (${response.status})`;
        }

        error.statusCode = response.status;
        error.data = data;
        return error;
    }

    // Ответа нет — сеть или таймаут
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        error.message = 'Сервер не ответил вовремя. Попробуйте ещё раз.';
    } else if (error.request) {
        error.message = 'Не удалось связаться с сервером. Проверьте соединение.';
    }

    error.statusCode = null;
    return error;
}

// ---------- инстансы ----------

export const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
});

export const publicApi = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
});

// signin/register/refresh тоже должны отдавать читаемое сообщение
publicApi.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(normalizeError(error))
);

// ---------- request: подставляем access-токен ----------

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');

    if (token && !isAuthUrl(config.url)) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// ---------- single-flight refresh ----------

let refreshPromise = null;

function refreshTokens() {
    if (refreshPromise) return refreshPromise;

    const refreshToken = localStorage.getItem('refresh_token');

    if (!refreshToken) {
        return Promise.reject(new Error('Сессия истекла, войдите снова'));
    }

    refreshPromise = publicApi
        .post('/auth/refresh', {}, {
            headers: { Authorization: `Bearer ${refreshToken}` },
        })
        .then(({ data }) => {
            saveTokens(data);
            return data;
        })
        .finally(() => {
            refreshPromise = null;
        });

    return refreshPromise;
}

// ---------- response: 401 → refresh → повтор ----------

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config;
        const is401 = error.response?.status === 401;

        if (!is401 || !original || isAuthUrl(original.url) || original._retry) {
            return Promise.reject(normalizeError(error));
        }

        original._retry = true;

        try {
            const data = await refreshTokens();
            original.headers.Authorization = `Bearer ${data.access_token}`;
            return api(original);
        } catch (refreshError) {
            hardLogout();
            return Promise.reject(normalizeError(refreshError));
        }
    }
);