import CurrentChat from "./Chat/CurrentChat";
import Sidebar from "./Sidebar/Sidebar";
import LeftPanel from "@/assets/images/LeftPanel.svg?react";
import Header from "@/assets/images/Header.svg?react";
import RightPanel from "@/assets/images/RightPanel.svg?react";

export default function MainPage() {
    return (
        <div
            id="core"
            className="w-full h-screen  bg-[radial-gradient(circle_at_center,#2B2B2B_0%,#000000_100%)] relative flex z-0"
        >
            <div className="absolute inset-0 pointer-events-none z-10">
                <LeftPanel  className="absolute left-0 top-0 h-full w-[265px]" preserveAspectRatio="xMinYMin slice" />
                <Header     className="absolute left-0 top-0 w-[90%] h-auto" />
                <RightPanel className="absolute right-0 top-0 h-full w-auto" preserveAspectRatio="xMaxYMin slice" />
            </div>

            <Sidebar />

            <CurrentChat />
        </div>
    )
}