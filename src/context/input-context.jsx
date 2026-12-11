import { createContext, useContext, useRef, useState } from "react";
import { useAppContext } from "./app-context";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { aiService } from "@/services/ai.service";
import { toast } from "sonner";
import { userService } from "@/services/user.service";

const InputContext = createContext({
    inputText: ''
})

export function InputContextProvider({ children }) {
    const [inputText, setInputText] = useState('')
    const inputRef = useRef(null)
    const [isPromptProcessing, setIsPromptProcessing] = useState(false)
    const [currentModel, setCurrentModel] = useState({})

    const [isError, setIsError] = useState(false)
    const [error, setError] = useState(null)

    const { selectedChat, changeSelectedChat } = useAppContext()
    const queryClient = useQueryClient()

    const {
        data: user,
        isLoading: isLoadingUser,
        isError: isErrorUser,
        error: errorUser,
        refetch: refetchUser
    } = useQuery({
        queryKey: ['user'],
        queryFn: () => userService.getUser(),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: true
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (params) => aiService.generate(params),
        onSuccess: (data) => {
            queryClient.setQueryData(
                ['messages', data?.chatId],
                (oldMessages) => [
                    data,
                    ...(oldMessages ?? [])
                ]
            )

            queryClient.invalidateQueries({
                queryKey: ['messages', data?.chatId]
            })

            queryClient.invalidateQueries({
                queryKey: ['chats']
            })

            changeSelectedChat(data?.chatId)
        },
        onError: (error) => {
            console.log("Ошибка запроса:")
            console.log(error)

            queryClient.setQueryData(
                ['messages', selectedChat],
                (oldMessages) => [
                    {
                        id: `temp-${Date.now()}`,
                        chatId: selectedChat,
                        from: 'assistant',
                        text: error.message,
                        type: 'ERROR',
                        createdAt: new Date().toISOString(),
                    },
                    ...(oldMessages ?? [])
                ]
            )

            setIsError(true)
            setError(error)
        }
    })

    const changeModel = (model) => {
        console.log("changeModel: ", model);

        setCurrentModel(model)
    }

    const onSubmit = async (data) => {
        setIsPromptProcessing(true)
        setIsError(false)
        setError(null)

        if (!inputText.trim()) {
            toast.error("Некорректный текст запроса");
            setIsPromptProcessing(false)
            return;
        }

        if (!currentModel?.modelName) {
            toast.error("Не выбрана модель")
            setIsPromptProcessing(false)
            return;
        }

        setIsPromptProcessing(false)

        const params = {
            "model": currentModel.modelName,
            "chat_id": selectedChat,
            "text": inputText
        }

        setInputText('')

        const chat = {
            id: selectedChat ?? crypto.randomUUID(),
            userId: user.id ?? null,
            title: 'Новый чат',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }

        queryClient.setQueryData(
            ['messages', selectedChat],
            (oldMessages) => [
                {
                    id: crypto.randomUUID(),
                    chatId: chat.id,
                    from: 'user',
                    text: inputText,
                    createdAt: new Date().toISOString(),
                },
                ...(oldMessages ?? [])
            ]
        )

        if (chat.id !== selectedChat) {
            queryClient.setQueryData(
                ['chats'],
                (oldChats) => [
                    chat,
                    ...(oldChats ?? [])
                ]
            )
        }

        changeSelectedChat(chat.id)

        console.log("Чат: ", chat);
        console.log("Новый запрос: ", params);

        mutate(params)
        return true;
    }

    const value = {
        inputText,
        inputRef,
        changeInputText: setInputText,
        currentModel,
        changeModel,
        isPromptProcessing,
        onSubmit,
        isPending,
        isError,
        error
    }

    return (
        <InputContext.Provider value={ value }>
            { children }
        </InputContext.Provider>
    )
}

export default InputContext

export function useInputContext() {
    return useContext(InputContext)
}