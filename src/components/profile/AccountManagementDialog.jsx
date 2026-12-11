import style from './Profile.module.scss'
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Field, FieldGroup } from "../ui/field";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userService } from "@/services/user.service";
import { useState } from "react";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import TextureFilter from '../other/TextureFilter';

const formSchema = z.object({
    name: z
        .string()
        .min(1, { message: "Введите имя" })
        .max(100, { message: "Максимум 100 символов" })
});

export default function AccountManagementDialog({ userName }) {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(formSchema),
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (credentials) => userService.updateUser(credentials),
        onSuccess: (data) => {
            console.log("mutate/onSuccess обновление данных пользователя завершилось успешно");

            const userData = {
                id: data.id,
                name: data.name,
                email: data.email,
                createdAt: data.createdAt,
                updatedAt: data.updatedAt,
            };

            queryClient.setQueryData(['user'], userData);
            toast.success("Данные аккаунта успешно обновлены!");
            setIsOpen(false);
        },
        onError: (error) => {
            toast.error("Ошибка обновления");
        }
    })

    const onSubmit = (data) => {
        console.log(data);

        mutate({
            name: data.name
        });
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <div
                    className={style.Profile__Wrapper__Container__EditProfileButton}
                    id="title"
                >
                    <p>Редактировать</p>
                    <TextureFilter
                        id="texture-profile"
                        size={4}
                        radius={4}
                        region={{ x: "0%", y: "0%", width: "100%", height: "100%" }}
                    />
                </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm mt-4">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-4"
                >
                    <DialogHeader>
                        <DialogTitle>Редактировать Аккаунт</DialogTitle>
                        <DialogDescription>
                            Внесите изменения в свой профиль здесь. Когда закончите, нажмите «Сохранить».
                        </DialogDescription>
                    </DialogHeader>
                    <FieldGroup className="flex flex-col gap-4">
                        <Field>
                            <Label htmlFor="name-1">Имя</Label>
                            <Input
                                {...register("name")}
                                id="name-1"
                                name="name"
                                defaultValue={userName ?? "Эмиль..."}
                            />
                            {errors.name && (
                                <p className="text-sm text-red-500 mt-1">
                                    {errors.name.message}
                                </p>
                            )}
                        </Field>
                    </FieldGroup>
                    <DialogFooter className="border-t-0 pt-4">
                        <DialogClose asChild>
                            <Button variant="outline">Отменить</Button>
                        </DialogClose>
                        <Button
                            type="submit"
                            disabled={isPending}
                        >
                            {isPending && <Spinner />}
                            Сохранить
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>

        </Dialog>
    )
}