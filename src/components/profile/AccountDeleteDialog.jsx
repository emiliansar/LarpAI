import style from './Profile.module.scss'
import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "@/services/user.service";
import { useAuthContext } from "@/context/auth-context";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Spinner } from "../ui/spinner";
import ProfilePageAccountDeleteButtonBg from '@/assets/images/ProfilePage__AccountDeleteButton__Bg.svg?react'

export default function AccountDeleteDialog() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient();
    const { changeIsAuth } = useAuthContext()
    const navigate = useNavigate()

    const { mutate, isPending } = useMutation({
        mutationFn: () => userService.deleteUser(),
        onSuccess: (_) => {
            queryClient.clear();
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            changeIsAuth(false)

            toast.success("Аккаунт успешно удалён");
            navigate("/auth")
            setIsOpen(false)
        },
        onError: (error) => {
            console.log(error);
            toast.error("Возникла ошибка");
        }
    });

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <button className={style.Profile__Wrapper__Container__AccountDelete}>
                    <p>Удалить аккаунт</p>

                    <ProfilePageAccountDeleteButtonBg
                        className={style.Profile__Wrapper__Container__AccountDelete__Bg}
                    />
                </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm mt-4">
                <DialogHeader>
                    <DialogTitle>Удалить аккаунт</DialogTitle>
                    <DialogDescription>
                        Пожалуйста, еще раз подтвердите, хотите ли вы удалить аккаунт. После удаления аккаунта все данные будут удалены без возможности восстановления. Будьте осторожны при выполнении этой операции.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="border-t-0 pt-4">
                    <DialogClose asChild>
                        <Button variant="outline">Отменить</Button>
                    </DialogClose>
                    <Button
                        type="submit"
                        variant="destructive"
                        disabled={isPending}
                        onClick={mutate}
                    >
                        {isPending && <Spinner />}
                        Подтвердить удаление
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}