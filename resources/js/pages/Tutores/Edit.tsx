import { Head, Link, useForm, router } from "@inertiajs/react";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Loader2, UserPlus } from "lucide-react";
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
import CuotasTable from "@/components/CuotasCadeteTable";
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogDescription,
    AlertDialogTitle,
    AlertDialogFooter,
    AlertDialogCancel,
    AlertDialogAction,
} from "@/components/ui/alert-dialog";

interface Estado {
    id: number;
    nombre: string;
}

interface Cadete {
    id: number;
    apellido: string;
    nombre: string;
}

interface Tutor {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    email: string;
    telefono: string;
    direccion: string;
}

interface Props {
    tutor: Tutor;
    cadetes: Cadete[];
}

export default function Edit({
    tutor,
    cadetes,
}: Props) {

    const { data, setData, put, processing, errors } = useForm({
        dni: tutor.dni,
        apellido: tutor.apellido,
        nombre: tutor.nombre,
        email: tutor.email,
        telefono: tutor.telefono,
        direccion: tutor.direccion,
    });


    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(`/tutors/${tutor.id}`);
    };

    return (
        <>
            <Head title="Editar Tutor" />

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
                            <Link href="/tutores">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Editar Tutor
                            </h2>
                            <p className="text-muted-foreground">
                                Modificar la información del tutor en el sistema.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                    <UserPlus className="h-5 w-5 text-muted-foreground" />
                                    Datos del tutor
                                </CardTitle>
                                <CardDescription>
                                    Complete los campos obligatorios para actualizar.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* DNI y telefono */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            DNI
                                        </label>
                                        <input
                                            type="text"
                                            value={data.dni}
                                            placeholder="Ej: 38123456"
                                            onChange={(e) =>
                                                setData("dni", e.target.value)
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.dni && (
                                            <p className="text-xs text-red-400">
                                                {errors.dni}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Número de teléfono
                                        </label>
                                        <input
                                            type="tel"
                                            value={data.telefono}
                                            placeholder="Ej: 3871234567"
                                            onChange={(e) =>
                                                setData("telefono", e.target.value)
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.telefono && (
                                            <p className="text-xs text-red-400">
                                                {errors.telefono}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Apellido y nombre */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Apellido
                                        </label>
                                        <input
                                            type="text"
                                            value={data.apellido}
                                            placeholder="Ej: Gomez"
                                            onChange={(e) =>
                                                setData("apellido", e.target.value)
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.apellido && (
                                            <p className="text-xs text-red-400">
                                                {errors.apellido}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Nombre
                                        </label>
                                        <input
                                            type="text"
                                            value={data.nombre}
                                            placeholder="Ej: Juan Manuel"
                                            onChange={(e) =>
                                                setData("nombre", e.target.value)
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.nombre && (
                                            <p className="text-xs text-red-400">
                                                {errors.nombre}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Correo y direccion */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Correo Electrónico
                                        </label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            placeholder="nombre@universidad.edu.ar"
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.email && (
                                            <p className="text-xs text-red-400">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Dirección real
                                        </label>
                                        <input
                                            type="text"
                                            value={data.direccion}
                                            placeholder="Calle Falsa 123"
                                            onChange={(e) =>
                                                setData(
                                                    "direccion",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.direccion && (
                                            <p className="text-xs text-red-400">
                                                {errors.direccion}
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
                                <Link href="/tutores">Cancelar</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                            >
                                {processing ? "Guardando..." : "Guardar Tutor"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}