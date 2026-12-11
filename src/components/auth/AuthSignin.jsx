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
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const formSchema = z.object({
    email: z
        .string()
        .min(1, { message: "Введите email" })
        .max(500, { message: "Максимум 500 символов" })
        .email({ message: "Введите корректный email" }),
    password: z
        .string()
        .min(5, { message: "Пароль должен содержать минимум 5 символов" })
});

export default function AuthSignin() {
    const queryClient = useQueryClient();
    const { changeIsAuth, login } = useAuthContext();
    const navigate = useNavigate()

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (credentials) => authService.signin(credentials),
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
            toast.error("Ошибка авторизации. См. консоль");
            console.error("Ошибка авторизации:", error);
        }
    });

    const onSubmit = (data) => {
        mutate({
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
                        Авторизация
                    </p>
    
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
                </div>

                <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full h-10 text-[20px]"
                >
                    {isPending && <Spinner className="mr-2 h-5 w-5" />}
                    {isPending ? "Вход..." : "Войти"}
                    {/* Вход{isPending && "..."} */}
                </Button>

                <p className="flex flex-col items-center justify-center text-center text-sm text-[#CACACA]">
                    Нет аккаунта?{" "}
                    <Link
                        to="/auth/signup"
                        className="font-bold text-white hover:underline underline-offset-4 transition-colors"
                    >
                        Зарегистрироваться
                    </Link>
                </p>
            </form>
        </Form>
    );
}