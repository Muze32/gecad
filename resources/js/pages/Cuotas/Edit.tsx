import { Head, Link, useForm } from "@inertiajs/react";
import { type FormEvent } from "react";
import { ArrowLeft, UserPlus } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Cuota {
    id: number;
    monto: number;
    mes: number;
    anio: number;
    anio_cursado: number;
    fecha_vencimiento: string;
}

interface Props {
    cuota: Cuota;
}

const MESES = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
];

export default function Edit({ cuota }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        monto: cuota.monto,
        mes: cuota.mes,
        anio_cursado: cuota.anio_cursado,
        anio: cuota.anio,
        fecha_vencimiento: cuota.fecha_vencimiento,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(`/cuotas/${cuota.id}`);
    };

    return (
        <>
            <Head title="Editar Cuota" />

            <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
                <div className="flex-1 space-y-6 max-w-5xl mx-auto">
                    {/* Encabezado */}
                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            asChild
                            className="border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                        >
                            <Link href="/cuotaes">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Editar Cuota
                            </h2>
                            <p className="text-muted-foreground">
                                Modificar la información del cuota en el
                                sistema.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                    <UserPlus className="h-5 w-5 text-muted-foreground" />
                                    Datos del cuota
                                </CardTitle>
                                <CardDescription>
                                    Complete los campos obligatorios para
                                    actualizar.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* Monto y fecha de vencimiento */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Monto
                                        </label>
                                        <input
                                            type="text"
                                            value={data.monto}
                                            placeholder="Ej: 38123456"
                                            onChange={(e) =>
                                                setData(
                                                    "monto",
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.monto && (
                                            <p className="text-xs text-red-400">
                                                {errors.monto}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Fecha de vencimiento
                                        </label>
                                        <input
                                            type="date"
                                            value={data.fecha_vencimiento}
                                            placeholder="Ej: 3871234567"
                                            onChange={(e) =>
                                                setData(
                                                    "fecha_vencimiento",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.fecha_vencimiento && (
                                            <p className="text-xs text-red-400">
                                                {errors.fecha_vencimiento}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Mes, anio cursado y anio */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {/* Mes */}
                                    <div className="w-full sm:w-44">
                                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                                            Mes
                                        </label>
                                        <Select
                                            value={String(data.mes)}
                                            onValueChange={(value) =>
                                                setData("mes", Number(value))
                                            }
                                        >
                                            <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                                <SelectValue placeholder="Todos los años" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                                {MESES.map((mes, i) => (
                                                    <SelectItem
                                                        key={i}
                                                        value={String(i + 1)}
                                                    >
                                                        {mes}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {/* Anio de cursado */}
                                    <div className="w-full sm:w-44">
                                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                                            Filtrar por año de cursado
                                        </label>
                                        <Select
                                            value={String(data.anio_cursado)}
                                            onValueChange={(value) =>
                                                setData(
                                                    "anio_cursado",
                                                    Number(value),
                                                )
                                            }
                                        >
                                            <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                                <SelectValue placeholder="Todos los años" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                                <SelectItem value="1">
                                                    1° Año
                                                </SelectItem>
                                                <SelectItem value="2">
                                                    2° Año
                                                </SelectItem>
                                                <SelectItem value="3">
                                                    3° Año
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Año
                                        </label>
                                        <input
                                            type="text"
                                            value={data.anio}
                                            placeholder="Ej: 38123456"
                                            onChange={(e) =>
                                                setData(
                                                    "anio",
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.anio && (
                                            <p className="text-xs text-red-400">
                                                {errors.anio}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Botones de acción */}
                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                            <Button
                                variant="outline"
                                type="button"
                                asChild
                                className="border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                            >
                                <Link href="/cuotas">Cancelar</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                            >
                                {processing ? "Guardando..." : "Guardar cuota"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
