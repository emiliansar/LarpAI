import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { InputGroupButton } from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";
import { useInputContext } from "@/context/input-context";
import { modelsService } from "@/services/models.service";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

// 1. отображение скелетона при загрузке
// 2. выбор и отображение первой модели из списка
// 3. меню с выбором моделей
// 4. замена модели в InputContext при выборе другой модели в меню

export default function DropdownModels() {
    const {
        currentModel,
        changeModel,
        changeModelsList
    } = useInputContext()

    const {
        data: models,
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        queryKey: ['models'],
        queryFn: () => modelsService.getModels(),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: true
    });

    useEffect(() => {
        if (models?.length && !currentModel?.id) {
            // changeModelsList(models)
            changeModel(models[0]);
        }
    }, [models, currentModel, changeModel]);

    if (isLoading) {
        return (
            <InputGroupButton size="sm" variant="outline" className="ml-auto" disabled>
                <Skeleton className="h-4 w-24" />
            </InputGroupButton>
        );
    }

    if (isError || !models?.length) return null;

    const selected = currentModel ?? models[0];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <InputGroupButton
                    size="sm"
                    variant="default"
                    aria-label={`Model: ${selected.name}`}
                    className="ml-auto"
                >
                    {selected.name}
                </InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuRadioGroup
                    value={String(selected.id)}
                    onValueChange={(value) => {
                        const next = models.find((m) => String(m.id) === value);
                        if (next) changeModel(next)
                    }}
                >
                    {models.map((m) => (
                        <DropdownMenuRadioItem
                            key={m.id}
                            value={String(m.id)}
                        >
                            {m.name}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}