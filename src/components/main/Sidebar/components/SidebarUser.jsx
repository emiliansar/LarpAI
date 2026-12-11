import style from "../Sidebar.module.scss";
import { useAuthContext } from "@/context/auth-context"
import { userService } from "@/services/user.service";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
// import person from '@/assets/images/person.svg';
import user_avatar from "@/assets/images/TestUserAvatar.png"
import { Button } from "@/components/ui/button";
import TextureFilter from "@/components/other/TextureFilter";

export default function SidebarUser() {
    const { isAuth } = useAuthContext()

    const {
        data: user,
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        queryKey: ['user'],
        queryFn: () => userService.getUser(),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: !!isAuth
    });

    if (!isAuth) {
        <div className={style.ChatList__User}>
            <Link
                to={'/auth'}
                className="text-white"
            >Войдите в аккаунт</Link>
        </div>
    }

    return (
        <div className={style.ChatList__User}>
            <Link
                to={'/profile'}
                className={style.ChatList__User__Link}
            >
                <img src={user_avatar} alt="Аватар" />
                <span>{user?.name}</span>
                <TextureFilter
                    id="texture-profile"
                    size={4}
                    radius={4}
                    region={{ x: "0%", y: "0%", width: "100%", height: "100%" }}
                />
            </Link>
        </div>
    )
}