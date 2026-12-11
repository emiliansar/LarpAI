import style from "./Chat.module.scss"
import { useAppContext } from "@/context/app-context"
import { msgService } from "@/services/message.service"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useRef, useState } from "react"
import { MarkdownRender } from "./MarkdownRender"
import { useInputContext } from "@/context/input-context"
import { Message, MessageContent } from "../../ui/message"
import { Bubble, BubbleContent } from "../../ui/bubble"
import { ChatMessage } from "./ChatMessage"

export function MessagesList() {
    const {
        selectedChat
    } = useAppContext()

    const messagesEndRef = useRef(null)
    const { isError: isInputError, error: inputError } = useInputContext()

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'auto' })
    }

    const {
        data: messages,
        isLoading,
        isError,
        error,
        isSuccess,
        refetch
    } = useQuery({
        queryKey: ['messages', selectedChat],
        queryFn: () => msgService.getMessages(selectedChat),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        enabled: !!selectedChat
    })

    useEffect(() => {
        scrollToBottom()
    }, [messages])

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

    const displayMessage = messages ? [...messages].reverse() : []

    return (
        <div className={style.Container}>
            <div className={style.MessagesList}>
                {displayMessage?.map(msg => (
                    <ChatMessage key={msg.id} msg={msg} />
                ))}

                <div ref={messagesEndRef}></div>
            </div>
        </div>
    )
}