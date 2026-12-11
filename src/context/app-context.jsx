import { createContext, useContext, useState } from "react";

const AppContext = createContext({
    selectedChat: null
})

export function AppContextProvider({ children }) {
    const [selectedChat, setSelectedChat] = useState(null)

    const changeSelectedChat = (id) => {
        // if (!id || id === null) {
        //     throw new Error("Передан неправильный идентификатор чата");
        // }

        setSelectedChat(id)
    }

    const value = {
        selectedChat,
        changeSelectedChat
    }

    return (
        <AppContext.Provider value={ value }>
            { children }
        </AppContext.Provider>
    )
}

export default AppContext

export function useAppContext() {
    return useContext(AppContext)
}