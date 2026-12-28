import { Head, Link, useForm } from "@inertiajs/react";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Search, UserPlus, Users } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Tutor } from "@/types";
import ObservacionesCard from "@/components/ObservacionesCard";

interface CadeteOpcion {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    anio: number;
}

interface Props {
    tutor: Tutor & { cadetes?: { id: number }[] };
    cadetes: CadeteOpcion[];
}

export default function Edit({ tutor, cadetes }: Props) {
    const [busquedaCadete, setBusquedaCadete] = useState("");

    const { data, setData, put, processing, errors } = useForm({
        dni: tutor.dni ?? "",
        apellido: tutor.apellido ?? "",
        nombre: tutor.nombre ?? "",
        email: tutor.email ?? "",
        telefono: tutor.telefono ?? "",
        direccion: tutor.direccion ?? "",
        observaciones: tutor.observaciones ?? "",
        cadete_ids: (tutor.cadetes ?? []).map((c) => c.id),
    });

    const cadetesFiltrados = cadetes
        .filter((cadete) => {
            const termino = busquedaCadete.trim().toLowerCase();
            if (!termino) return true;
            return `${cadete.apellido} ${cadete.nombre} ${cadete.dni}`
                .toLowerCase()
                .includes(termino);
        })
        .sort((a, b) => {
            const aSel = data.cadete_ids.includes(a.id) ? 0 : 1;
            const bSel = data.cadete_ids.includes(b.id) ? 0 : 1;
            return aSel - bSel;
        });

    const toggleCadete = (id: number) => {
        const existe = data.cadete_ids.includes(id);
        setData(
            "cadete_ids",
            existe
                ? data.cadete_ids.filter((item) => item !== id)
                : [...data.cadete_ids, id],
        );
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(`/tutores/${tutor.id}`);
    };

    return (
        <>
            <Head title="Editar Tutor" />

            <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
                <div className="flex-1 space-y-6 max-w-5xl mx-auto">
                    {/* Encabezado */}
                    <div className="flex items-center gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => window.history.back()}
                            className="border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Editar Tutor
                            </h2>
                            <p className="text-muted-foreground">
                                Modificar la información del tutor en el
                                sistema.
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
                                    Complete los campos obligatorios para
                                    actualizar.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* DNI y telefono */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="dni">DNI</Label>
                                        <Input
                                            id="dni"
                                            type="text"
                                            value={data.dni}
                                            placeholder="Ej: 38123456"
                                            onChange={(e) =>
                                                setData("dni", e.target.value)
                                            }
                                        />
                                        {errors.dni && (
                                            <p className="text-xs text-red-400">
                                                {errors.dni}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="telefono">
                                            Número de teléfono
                                        </Label>
                                        <Input
                                            id="telefono"
                                            type="tel"
                                            value={data.telefono}
                                            placeholder="Ej: 3871234567"
                                            onChange={(e) =>
                                                setData(
                                                    "telefono",
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        {errors.dni && (
                                            <p className="text-xs text-red-400">
                                                {errors.telefono}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Apellido y nombre */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="apellido">
                                            Apellido
                                        </Label>
                                        <Input
                                            id="apellido"
                                            type="text"
                                            value={data.apellido}
                                            placeholder="Ej: Gomez"
                                            onChange={(e) =>
                                                setData(
                                                    "apellido",
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        {errors.apellido && (
                                            <p className="text-xs text-red-400">
                                                {errors.apellido}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="nombre">Nombre</Label>
                                        <Input
                                            id="nombre"
                                            type="text"
                                            value={data.nombre}
                                            placeholder="Ej: Juan Manuel"
                                            onChange={(e) =>
                                                setData(
                                                    "nombre",
                                                    e.target.value,
                                                )
                                            }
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
                                        <Label htmlFor="email">
                                            Correo Electrónico
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            placeholder="Ej: nombre@universidad.edu.ar"
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                        />
                                        {errors.email && (
                                            <p className="text-xs text-red-400">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="direccion">
                                            Dirección:
                                        </Label>
                                        <Input
                                            id="direccion"
                                            type="text"
                                            value={data.direccion}
                                            placeholder="Ej: Calle Principal 123"
                                            onChange={(e) =>
                                                setData(
                                                    "direccion",
                                                    e.target.value,
                                                )
                                            }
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

                        <ObservacionesCard
                            id="edit-tutor-observaciones"
                            value={data.observaciones ?? ""}
                            onChange={(val) => setData("observaciones", val)}
                            error={errors.observaciones}
                            descripcion="Notas internas, horarios de contacto o aclaraciones sobre el tutor."
                            placeholder="Ej: Prefiere contacto por WhatsApp después de las 18:00, responsable de dos cadetes..."
                        />

                        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                    <Users className="h-5 w-5 text-muted-foreground" />
                                    Cadetes asignados ({data.cadete_ids.length})
                                </CardTitle>
                                <CardDescription>
                                    Seleccione los cadetes que están a cargo de este tutor.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="relative">
                                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        type="text"
                                        placeholder="Buscar por apellido, nombre o DNI..."
                                        value={busquedaCadete}
                                        onChange={(e) =>
                                            setBusquedaCadete(e.target.value)
                                        }
                                        className="pl-9"
                                    />
                                </div>

                                <div className="max-h-64 overflow-y-auto rounded-md border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                                    {cadetesFiltrados.length === 0 ? (
                                        <p className="p-4 text-sm text-center text-muted-foreground">
                                            No se encontraron cadetes.
                                        </p>
                                    ) : (
                                        cadetesFiltrados.map((cadete) => {
                                            const checked =
                                                data.cadete_ids.includes(
                                                    cadete.id,
                                                );

                                            return (
                                                <label
                                                    key={cadete.id}
                                                    className="flex items-center justify-between px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <input
                                                            type="checkbox"
                                                            checked={checked}
                                                            onChange={() =>
                                                                toggleCadete(
                                                                    cadete.id,
                                                                )
                                                            }
                                                            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                                                        />
                                                        <span className="font-medium text-slate-900 dark:text-slate-100">
                                                            {cadete.apellido},{" "}
                                                            {cadete.nombre}
                                                        </span>
                                                    </div>
                                                    <span className="text-xs text-muted-foreground">
                                                        DNI {cadete.dni} ·{" "}
                                                        {cadete.anio}° año
                                                    </span>
                                                </label>
                                            );
                                        })
                                    )}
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
