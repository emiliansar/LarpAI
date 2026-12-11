import Input from "@/components/main/Input/Input";
import { MessagesList } from "./MessagesList";

export default function CurrentChat() {
    return (
        <div
            id="currentChat"
            className="w-full rounded-[24px] flex flex-col z-20"
        >
            <MessagesList />
            <Input />
            <div className="flex items-center justify-center py-2.5">
                <p className="font-light text-[12px] text-white">
                    Содержимое, созданное ИИ, может быть неточным.
                </p>
            </div>
        </div>
    )
}