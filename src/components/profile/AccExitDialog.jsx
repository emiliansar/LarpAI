import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { useAuthContext } from "@/context/auth-context";

export default function AccExitDialog() {
    const [isOpen, setIsOpen] = useState(false)
    const { logout } = useAuthContext()

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <span
                    className="font-light text-[24px]"
                >
                    Выйти
                </span>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm mt-4">
                <DialogHeader>
                    <DialogTitle>Выйти из аккаунта</DialogTitle>
                    <DialogDescription>
                        Пожалуйста, еще раз подтвердите, хотите ли вы выйти из аккаунта.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="border-t-0 pt-4">
                    <DialogClose asChild>
                        <Button variant="outline">Отменить</Button>
                    </DialogClose>
                    <Button
                        type="submit"
                        variant="destructive"
                        onClick={logout}
                    >
                        Подтвердить выход
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}