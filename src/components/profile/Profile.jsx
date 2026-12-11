import style from './Profile.module.scss'
import HeaderPanel from "@/assets/images/HeaderPanel.svg?react";
import LeftBottomPanel from "@/assets/images/LeftBottomPanel.svg?react";
import CenterBottomPanel from "@/assets/images/CenterBottomPanel.svg?react";
import RightBottomPanel from "@/assets/images/RightBottomPanel.svg?react";
import { useQuery } from "@tanstack/react-query";
import user_avatar from "@/assets/images/TestUserAvatar.png"
import LogoImg from "@/assets/images/MainLogo.svg";
import AccountManagementDialog from "./AccountManagementDialog";
import AccountDeleteDialog from "./AccountDeleteDialog";
import { Link } from 'react-router-dom';
import TextureFilter from '../other/TextureFilter';
import ProfilePageAccountInfoBg from '@/assets/images/ProfilePage__AccountInfo__Bg.svg?react'
import AccExitDialog from './AccExitDialog';

export default function Profile() {
    const {
        data: user,
        isLoading,
        isFetching,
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
    });

    if (isLoading) {
        return (
            <div>Загрузка...</div>
        )
    }

    if (isError) {
        return (
            <div>Ошибка: {JSON.stringify(error.response?.data?.message)}</div>
        )
    }

    return (
        <div
            id="core"
            className={style.Profile}
        >
            <div className="absolute inset-0 pointer-events-none z-10">
                <HeaderPanel
                    className="absolute left-0 top-0 w-full h-auto"
                    preserveAspectRatio="xMidYMin slice"
                />
                <LeftBottomPanel
                    className="absolute left-0 bottom-0 w-[320px] h-auto"
                    preserveAspectRatio="xMinYMax slice"
                />
                <CenterBottomPanel
                    className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[40%] h-auto"
                    preserveAspectRatio="xMidYMax slice"
                />
                <RightBottomPanel
                    className="absolute right-0 bottom-0 w-[320px] h-auto"
                    preserveAspectRatio="xMaxYMax slice"
                />
            </div>

            <div
                id='wrapper'
                className={style.Profile__Wrapper}
            >
                <div className={style.Profile__Wrapper__Header}>
                    <Link to={'/'}>
                        <img src={LogoImg} alt="Логотип" className="" />
                    </Link>
                </div>

                <div name="container" className={style.Profile__Wrapper__Container}>
                    <div
                        className={style.Profile__Wrapper__Container__Title}
                        id="Title"
                    >
                        <p>Профиль</p>
                        <TextureFilter
                            id="texture-profile"
                            size={4}
                            radius={4}
                            region={{ x: "0%", y: "0%", width: "100%", height: "100%" }}
                        />
                    </div>

                    <AccountManagementDialog userName={user?.name} />

                    <div
                        className={style.Profile__Wrapper__Container__AccountInfo}
                        id="AccountIfo"
                    >
                        <div
                            className={style.Profile__Wrapper__Container__AccountInfo__Avatar}
                            id="avatar"
                        >
                            <img src={user_avatar} alt="Аватар" />
                        </div>

                        <div
                            className={style.Profile__Wrapper__Container__AccountInfo__Name}
                            id="name"
                        >
                            <p>{ user?.name }</p>
                        </div>

                        <div
                            id="separator"
                            className="max-w-61 w-full min-h-0.5 h-0.5 bg-linear-to-r from-white/0 via-white to-white/0"
                        ></div>

                        <div
                            className={style.Profile__Wrapper__Container__AccountInfo__Email}
                            id="email"
                        >
                            <p>{ user?.email }</p>
                        </div>

                        <ProfilePageAccountInfoBg
                            className={style.Profile__Wrapper__Container__AccountInfo__Bg}
                        />
                    </div>

                    <div
                        id="acc_del"
                        className={style.Profile__Wrapper__Container__AccountExit}
                    >
                        <p>Выйти из аккаунта</p>

                        <AccExitDialog />

                        <TextureFilter
                            id="texture-profile"
                            size={4}
                            radius={4}
                            region={{ x: "0%", y: "0%", width: "100%", height: "100%" }}
                        />
                    </div>

                    <AccountDeleteDialog />
                </div>
            </div>
        </div>
    )
}