import { Outlet } from "react-router-dom";
import Title from "@/assets/images/AuthTitle.svg?react";
import Bg from "@/assets/images/AuthFullBg.svg?react";

export default function AuthLayout() {
    return (
        <div
            id="core"
            className="w-full h-screen bg-[radial-gradient(circle_at_center,#2B2B2B_0%,#000000_100%)] relative flex justify-center items-center z-0"
        >
            <Bg
                aria-hidden="true"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 w-full h-full z-10 pointer-events-none select-none"
            />

            <div
                id="container"
                className="max-w-82.5 w-full flex flex-col items-center justify-center gap-30 z-20"
            >
                <div
                    id="title"
                    className="w-full flex items-center justify-center"
                >
                    <Title aria-label="Title" role="img" className="pointer-events-none select-none" />
                </div>

                <Outlet />
            </div>
        </div>
    )
}