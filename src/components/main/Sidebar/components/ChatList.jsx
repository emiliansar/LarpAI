import style from "@/components/main/Sidebar/Sidebar.module.scss"
import { useAppContext } from "@/context/app-context"
import { chatService } from "@/services/chat.service"
import { useQuery } from "@tanstack/react-query"

export function ChatList() {
    const {
        selectedChat,
        changeSelectedChat
    } = useAppContext()

    const {
        data: chats,
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        queryKey: ['chats'],
        queryFn: () => chatService.getChats(),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    if (isLoading) {
        return (
            <p>Загрузка...</p>
        )
    }

    if (isError) {
        console.log(JSON.stringify(error));
        console.log(error);
        return (
            <p>Ошибка</p>
        )
    }

    return (
        <div className={style.ChatList}>
            {chats?.map((chat, index) => {
                const isSelect = selectedChat === chat.id;

                return (
                    <button
                        key={index}
                        disabled={isSelect}
                        className={`${style.ChatList__Button} ${isSelect ? style.ChatList__ButtonActive : ""}`}
                        onClick={() => changeSelectedChat(chat.id)}
                    >
                        <span className={style.ChatList__Button__Span} title={typeof chat.title === "string" ? chat.title : undefined}>
                            {chat.title} {index}
                        </span>
                        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
                            <filter id="texture" x="-2%" y="-8.3%" width="104%" height="117%">
                                <feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="1" seed="2" result="noise" />
                                <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
                            </filter>
                        </svg>
                    </button>
                )
            })}
        </div>
    )
}