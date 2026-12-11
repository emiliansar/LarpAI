import { useAuthContext } from "@/context/auth-context";
import { authService } from "@/services/auth.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, FormControl, FormField, FormItem, FormMessage } from "../ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";
import { KeyRound, Mail, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const formSchema = z.object({
    name: z
        .string()
        .min(2, { message: "Минимум 2 символа" })
        .max(100, { message: "Максимум 100 символов" }), // 👈 Исправлено: было 500, стало 100
    email: z
        .string()
        .min(1, { message: "Введите email" })
        .max(500, { message: "Максимум 500 символов" })
        .email({ message: "Введите корректный email" }),
    password: z
        .string()
        .min(5, { message: "Минимум 5 символов" }),
    repassword: z
        .string()
        .min(1, { message: "Подтвердите пароль" })
}).refine(
  (data) => data.password === data.repassword,
  {
    message: "Пароли не совпадают",
    path: ["repassword"],
  }
);

export default function AuthSignup() {
    const queryClient = useQueryClient();
    const { changeIsAuth, login } = useAuthContext();
    const navigate = useNavigate()

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            repassword: ""
        },
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (credentials) => authService.register(credentials),
        onSuccess: (data) => {
            login(data)

            const userData = {
                id: data.id,
                name: data.name,
                email: data.email,
                createdAt: data.createdAt,
                updatedAt: data.updatedAt,
            };

            queryClient.setQueryData(['user'], userData);
            changeIsAuth(true);

            navigate("/")
        },
        onError: (error) => {
            console.error("Ошибка регистрации:", error);
        }
    });

    const onSubmit = (data) => {
        mutate({
            name: data.name,
            email: data.email,
            password: data.password
        });
    };

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="max-w-70 w-full mx-auto flex flex-col gap-6"
            >
                <div
                    name="mini-container"
                    className="max-w-[250px] w-full mx-auto flex flex-col gap-6"
                >
                    <p className="text-[20px] bold text-center text-white border-b-2">
                        Регистрация
                    </p>
    
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormControl>
                                    <InputGroup className="h-9">
                                        <InputGroupInput
                                            placeholder="Имя"
                                            className="text-white placeholder:text-white text-[20px]"
                                            {...field}
                                        />
                                        {/* <InputGroupAddon className="pr-4 text-muted-foreground">
                                            <User size={20} />
                                        </InputGroupAddon> */}
                                    </InputGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
    
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormControl>
                                    <InputGroup className="h-9">
                                        <InputGroupInput
                                            placeholder="Эл. почта"
                                            className="text-white placeholder:text-white text-[20px]"
                                            {...field}
                                        />
                                        {/* <InputGroupAddon className="pr-4 text-muted-foreground">
                                            <Mail size={20} />
                                        </InputGroupAddon> */}
                                    </InputGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
    
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormControl>
                                    <InputGroup className="h-9">
                                        <InputGroupInput
                                            type="password"
                                            placeholder="Пароль"
                                            className="text-white placeholder:text-white"
                                            {...field}
                                        />
                                        {/* <InputGroupAddon className="pr-4 text-muted-foreground">
                                            <KeyRound size={20} />
                                        </InputGroupAddon> */}
                                    </InputGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
    
                    <FormField
                        control={form.control}
                        name="repassword"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormControl>
                                    <InputGroup className="h-9">
                                        <InputGroupInput
                                            type="password"
                                            placeholder="Ещё раз пароль"
                                            className="text-white placeholder:text-white"
                                            {...field}
                                        />
                                        {/* <InputGroupAddon className="pr-4 text-muted-foreground">
                                            <KeyRound size={20} />
                                        </InputGroupAddon> */}
                                    </InputGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full h-10 text-base font-semibold"
                >
                    {isPending && <Spinner className="mr-2 h-5 w-5" />}
                    {isPending ? "Создание..." : "Создать аккаунт"}
                </Button>

                <p
                    className="flex flex-col items-center justify-center text-center text-sm text-[#CACACA]"
                >
                    Уже есть аккаунт?{" "}
                    <Link
                        to="/auth/signin"
                        className="font-bold text-white hover:underline underline-offset-4 transition-colors"
                    >
                        Войти
                    </Link>
                </p>
            </form>
        </Form>
    );
}