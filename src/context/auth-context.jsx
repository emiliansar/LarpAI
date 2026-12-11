import { authService } from "@/services/auth.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const TOKEN_BUFFER = 0;

const MSK_TIME = {
    timeZone: 'Europe/Moscow',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
};

const AuthContext = createContext({
    isAuth: false,
    isTokenAnalysis: false
})

function readTokens() {
    return {
        accessToken: localStorage.getItem('access_token'),
        refreshToken: localStorage.getItem('refresh_token'),
        accessExpiredAt: Number(localStorage.getItem('access_expired_at') ?? 0),
        refreshExpiredAt: Number(localStorage.getItem('refresh_expired_at') ?? 0),
    }
}

function saveTokens(data) {
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('refresh_token', data.refresh_token);
    localStorage.setItem('access_expired_at', data.access_expired_at);
    localStorage.setItem('refresh_expired_at', data.refresh_expired_at);
}

function clearTokens() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('access_expired_at');
    localStorage.removeItem('refresh_expired_at');
}

export function AuthContextProvider({ children }) {
    const queryClient = useQueryClient();

    const [isAuth, setIsAuth] = useState(false)
    const [isTokenAnalysis, setIsTokenAnalysis] = useState(true)
    const navigate = useNavigate()
    const refreshInFlight = useRef(false)

    const logout = () => {
        clearTokens()
        queryClient.clear()
        setIsAuth(false)
        setIsTokenAnalysis(false)
        navigate('/auth')
    }

    const login = (tokens) => {
        clearTokens();
        queryClient.clear()
        saveTokens(tokens)
        setIsAuth(true)
    };

    const {
        mutate,
        isPending
    } = useMutation({
        mutationFn: () => authService.refresh(),
        onSuccess: (data) => {
            refreshInFlight.current = false;
            saveTokens(data)

            const access_exp = new Date(data.access_expired_at);
            console.log("AccessToken истекает ", access_exp.toLocaleTimeString('ru-RU', MSK_TIME));

            const refresh_exp = new Date(data.refresh_expired_at);
            console.log("RefreshToken истекает ", refresh_exp.toLocaleTimeString('ru-RU', MSK_TIME));

            setIsTokenAnalysis(false)
            setIsAuth(true)
        },
        onError: (error) => {
            toast.error("Не удалось обновить токен доступа")
            console.log("Error: ", error)

           logout()
        }
    });

    useEffect(() => {
        const now = Date.now()
        const {
            accessToken,
            refreshToken,
            accessExpiredAt,
            refreshExpiredAt
        } = readTokens()

        if (!accessToken) {
            console.log("Нет access токена. Приговор: повторная авторизация")
            return logout();
        }

        if (!refreshToken) {
            console.log("Нет refresh токена. Приговор: повторная авторизация")
            return logout();
        }

        console.log("Токены access и refresh есть!");

        const isAccessExpired = now > accessExpiredAt - TOKEN_BUFFER; // 19:05
        const isRefreshExpired = now >= refreshExpiredAt - TOKEN_BUFFER;

        if (isAccessExpired) {
            console.log("Истёк access токен")

            if (isRefreshExpired) {
                console.log("Истёк refresh токен")
                logout()
                return;
            }

            if (refreshInFlight.current) return;
            console.log("Истёк access - обновляем токен");
            refreshInFlight.current = true
            mutate()
            return;
        }

        setIsAuth(true)
        setIsTokenAnalysis(false)
    }, [])

    const value = {
        isAuth,
        changeIsAuth: setIsAuth,
        isTokenAnalysis,
        changeIsTokenAnalysis: setIsTokenAnalysis,
        logout,
        login
    }

    return (
        <AuthContext.Provider value={ value }>
            { children }
        </AuthContext.Provider>
    )
}

export default AuthContext

export function useAuthContext() {
    return useContext(AuthContext)
}