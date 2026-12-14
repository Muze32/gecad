import { RefreshCw, Search } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import CampoFiltroTexto from "@/components/CampoFiltroTexto";
import type { FiltroSelectConfig, FiltroTextoConfig } from "@/types/filtros";

interface PanelFiltrosProps<F extends Record<string, unknown>> {
    values: F;
    onChange: <K extends keyof F>(campo: K, valor: F[K]) => void;
    onSubmit: (e: FormEvent) => void;
    onLimpiar: () => void;
    textos?: FiltroTextoConfig<F>[];
    selects?: FiltroSelectConfig<F>[];
    mostrarDesactivados?: boolean;
    desactivadosKey?: Extract<keyof F, string>;
    submitLabel?: string;
}

export default function PanelFiltros<F extends Record<string, unknown>>({
    values,
    onChange,
    onSubmit,
    onLimpiar,
    textos = [],
    selects = [],
    submitLabel = "Buscar",
    mostrarDesactivados = false,
}: PanelFiltrosProps<F>) {
    const tieneControlesInferiores = selects.length > 0 || values.desactivados;

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Filtros de búsqueda
                </span>

                <button
                    type="button"
                    onClick={onLimpiar}
                    className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                    <RefreshCw className="w-3 h-3" />
                    Limpiar filtros
                </button>
            </div>

            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                {textos.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {textos.map((campo) => (
                            <CampoFiltroTexto
                                key={campo.key}
                                campo={campo.label}
                                value={String(values[campo.key] ?? "")}
                                onChange={(val) =>
                                    onChange(
                                        campo.key,
                                        val as F[typeof campo.key],
                                    )
                                }
                            />
                        ))}
                    </div>
                )}

                {tieneControlesInferiores ? (
                    <div className="flex flex-col lg:flex-row items-start justify-between gap-4 pt-2">
                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full lg:w-auto grow">
                            {selects.map((sel) => (
                                <div
                                    key={sel.key}
                                    className={`w-full sm:w-44 space-y-1.5 ${sel.className ?? ""}`}
                                >
                                    <Label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                        {sel.label}
                                    </Label>

                                    <Select
                                        value={String(values[sel.key] ?? "")}
                                        onValueChange={(val) =>
                                            onChange(
                                                sel.key,
                                                val as F[typeof sel.key],
                                            )
                                        }
                                    >
                                        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue
                                                placeholder={sel.placeholder}
                                            />
                                        </SelectTrigger>

                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            {sel.options.map((opt) => (
                                                <SelectItem
                                                    key={opt.value}
                                                    value={opt.value}
                                                >
                                                    {opt.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            ))}

                            {mostrarDesactivados && (
                                <div className="w-full sm:w-auto space-y-1.5">
                                    <Label
                                        htmlFor="filtro-inactivos"
                                        className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider"
                                    >
                                        Estado
                                    </Label>
                                    <div className="flex items-center justify-between gap-3 h-9 px-3 bg-background dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md">
                                        <span className="text-sm text-slate-700 dark:text-slate-300 select-none">
                                            Solo desactivados
                                        </span>
                                        <Switch

                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-2 w-full lg:w-auto lg:mt-[22px]">
                            <Button
                                type="submit"
                                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 text-white shadow cursor-pointer"
                            >
                                <Search className="w-4 h-4 mr-2" />
                                {submitLabel}
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 text-white shadow cursor-pointer"
                        >
                            <Search className="w-4 h-4 mr-2" />
                            {submitLabel}
                        </Button>
                    </div>
                )}
            </form>
        </div>
    );
}
