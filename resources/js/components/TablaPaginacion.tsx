import { router } from "@inertiajs/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PaginatedData } from "@/types/pagination";

interface TablaPaginacionProps<T> {
    paginacion: Pick<
        PaginatedData<T>,
        | "from"
        | "to"
        | "total"
        | "current_page"
        | "last_page"
        | "prev_page_url"
        | "next_page_url"
    >;
    entityLabel?: string;
    preserveScroll?: boolean;
    preserveState?: boolean;
}

export default function TablaPaginacion<T>({
    paginacion,
    entityLabel = "registros",
    preserveScroll = true,
    preserveState = true,
}: TablaPaginacionProps<T>) {
    const navegar = (url: string | null) => {
        if (!url) return;
        router.get(
            url,
            {},
            {
                preserveScroll,
                preserveState,
            },
        );
    };

    return (
        <div className="bg-white dark:bg-slate-900 px-6 py-4 border border-t-0 border-slate-200 dark:border-slate-800 rounded-b-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
                Mostrando{" "}
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {paginacion.from ?? 0}
                </span>{" "}
                a{" "}
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {paginacion.to ?? 0}
                </span>{" "}
                de{" "}
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {paginacion.total}
                </span>{" "}
                {entityLabel}
            </p>

            <div className="flex items-center gap-3">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!paginacion.prev_page_url}
                    onClick={() => navegar(paginacion.prev_page_url)}
                    className="bg-background dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Anterior
                </Button>

                <span className="text-sm text-muted-foreground bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg font-medium">
                    Página{" "}
                    <span className="text-slate-700 dark:text-slate-200 font-semibold">
                        {paginacion.current_page}
                    </span>{" "}
                    de{" "}
                    <span className="text-slate-700 dark:text-slate-200 font-semibold">
                        {paginacion.last_page}
                    </span>
                </span>

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!paginacion.next_page_url}
                    onClick={() => navegar(paginacion.next_page_url)}
                    className="bg-background dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                    Siguiente
                    <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
            </div>
        </div>
    );
}