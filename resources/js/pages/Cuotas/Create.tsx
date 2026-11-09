import { Head, Link, useForm } from "@inertiajs/react";
import { type FormEvent } from "react";
import { ArrowLeft, CreditCard } from "lucide-react"; // <--- Cambiado UserPlus por CreditCard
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
import { Label } from "@/components/ui/label";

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

export default function Create() {
    const fechaActual = new Date();
    const anio = fechaActual.getFullYear();
    const mes = String(fechaActual.getMonth() + 1).padStart(2, "0");
    const dia = String(fechaActual.getDate()).padStart(2, "0");
    const fechaF = `${anio}-${mes}-${dia}`;

    const { data, setData, post, processing, errors } = useForm({
        monto: "",
        mes: 1,
        anio_cursado: 1,
        anio: anio,
        fecha_vencimiento: fechaF,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post("/cuotas");
    };

    return (
        <>
            <Head title="Nueva Cuota" />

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
                            <Link href="/cuotas">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Nueva Cuota
                            </h2>
                            <p className="text-muted-foreground">
                                Registrar una nueva cuota en el sistema.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                    <CreditCard className="h-5 w-5 text-muted-foreground" />
                                    Informacion de la cuota
                                </CardTitle>
                                <CardDescription>
                                    Complete los campos obligatorios para agregar la cuota.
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
                                            placeholder="Ej: 1500.50"
                                            onChange={(e) =>
                                                setData(
                                                    "monto",
                                                    e.target.value,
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
                                    <div className="w-full">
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
                                                <SelectValue placeholder="Seleccione un mes" />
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
                                    <div className="w-full">
                                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                                            Año de cursado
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
                                                <SelectValue placeholder="Seleccione año" />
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

                                    {/* Año */}
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Año
                                        </label>
                                        <input
                                            type="text"
                                            value={data.anio}
                                            placeholder="Ej: 2026"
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
                                {processing ? "Guardando..." : "Guardar cuota"} {/* <--- Cambiado a Guardar cuota */}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}