import { Head, Link, useForm } from "@inertiajs/react";
import { type FormEvent, useState } from "react";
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
import { Label } from "@/components/ui/label";
import CuotasCadeteTable from "@/components/CuotasCadeteTable";

interface Cuota {
    id: number;
    mes: number;
    monto: number;
}

interface Estado {
    id: number;
    nombre: string;
}

interface Tutor {
    id: number;
    apellido: string;
    nombre: string;
}

interface EstadoCadete {
    id: number;
    nombre: string;
}

interface Props {
    estadoCadetes: EstadoCadete[];
    estadoCuotas: Estado[];
    cuotasAgrupadas: Record<string, Cuota[]>;
    tutores: Tutor[];
}

export default function Create({
    estadoCadetes,
    estadoCuotas,
    cuotasAgrupadas,
    tutores,
}: Props) {
    const [anioCursado, setAnioCursado] = useState<string>("1");
    const cuotas = cuotasAgrupadas[anioCursado] ?? [];

    const { data, setData, post, processing, errors } = useForm({
        dni: "",
        apellido: "",
        nombre: "",
        email: "",
        telefono: "",
        direccion_real: "",
        direccion_cursado: "",
        anio: 1,
        estado_id: estadoCadetes[0]?.id ?? 1,
        tutor_id: tutores[0]?.id ?? 1,
        cuotas: cuotas.map((cuota) => ({
            id: cuota.id,
            estado_id: -1,
        })),
    });

    const getEstado = (id: number): Estado => {
        const cuota = data.cuotas.find((cuota) => cuota.id === id);
        const estadoId = cuota?.estado_id ?? -1;
        const estado = estadoCuotas.find((estado) => estado.id === estadoId);

        return { id: estadoId, nombre: estado?.nombre ?? "No asignada" };
    };

    const cambiarCuota = (id: number, estado_id: number): void => {
        const existe = data.cuotas.some((cuota) => cuota.id === id);

        const nuevasCuotas = existe
            ? data.cuotas.map((cuota) =>
                cuota.id === id ? { ...cuota, estado_id } : cuota,
            )
            : [...data.cuotas, { id, estado_id }];

        setData("cuotas", nuevasCuotas);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post("/cadetes");
    };

    return (
        <>
            <Head title="Nuevo Cadete" />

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
                            <Link href="/cadetes">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Nuevo Cadete
                            </h2>
                            <p className="text-muted-foreground">
                                Registrar un nuevo cadete en el sistema.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                    <UserPlus className="h-5 w-5 text-muted-foreground" />
                                    Datos del cadete
                                </CardTitle>
                                <CardDescription>
                                    Complete los campos obligatorios para dar el alta.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* DNI */}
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

                                {/* Correo y teléfono */}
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

                                {/* Direcciones */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Dirección real
                                        </label>
                                        <input
                                            type="text"
                                            value={data.direccion_real}
                                            placeholder="Calle Principal 123"
                                            onChange={(e) =>
                                                setData(
                                                    "direccion_real",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.direccion_real && (
                                            <p className="text-xs text-red-400">
                                                {errors.direccion_real}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Dirección durante el cursado
                                        </label>
                                        <input
                                            type="text"
                                            value={data.direccion_cursado}
                                            placeholder="Calle Universitaria 456"
                                            onChange={(e) =>
                                                setData(
                                                    "direccion_cursado",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-md border border-input bg-background dark:bg-slate-950 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700"
                                        />
                                        {errors.direccion_cursado && (
                                            <p className="text-xs text-red-400">
                                                {errors.direccion_cursado}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Selects */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 items-center justify-items-center">
                                    <div className="space-y-2">
                                        <Label className="text-slate-700 dark:text-slate-300">
                                            Estado del cadete
                                        </Label>
                                        <Select
                                            value={String(data.estado_id)}
                                            onValueChange={(estado_id) =>
                                                setData(
                                                    "estado_id",
                                                    Number(estado_id),
                                                )
                                            }
                                        >
                                            <SelectTrigger className="h-10 bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                                <SelectValue placeholder="Seleccionar estado" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                                {estadoCadetes.map((estado) => (
                                                    <SelectItem
                                                        value={String(estado.id)}
                                                        key={estado.id}
                                                    >
                                                        {estado.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-slate-700 dark:text-slate-300">
                                            Año
                                        </Label>
                                        <Select
                                            value={String(data.anio)}
                                            onValueChange={(anio) =>
                                                setData("anio", Number(anio))
                                            }
                                        >
                                            <SelectTrigger className="h-10 bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                                <SelectValue placeholder="Seleccionar año" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                                <SelectItem value="1">1</SelectItem>
                                                <SelectItem value="2">2</SelectItem>
                                                <SelectItem value="3">3</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-slate-700 dark:text-slate-300">
                                            Tutor del cadete
                                        </Label>
                                        <Select
                                            value={String(data.tutor_id)}
                                            onValueChange={(tutor_id) =>
                                                setData(
                                                    "tutor_id",
                                                    Number(tutor_id),
                                                )
                                            }
                                        >
                                            <SelectTrigger className="h-10 bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                                <SelectValue placeholder="Seleccionar tutor" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                                {tutores.map((tutor) => (
                                                    <SelectItem
                                                        value={String(tutor.id)}
                                                        key={tutor.id}
                                                    >
                                                        {tutor.apellido}{" "}
                                                        {tutor.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Encabezado cuotas */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                    Cuotas del cadete
                                </h2>
                                <p className="text-muted-foreground">
                                    Visualize las cuotas del {anioCursado}°er año
                                    del cadete.
                                </p>
                            </div>

                            <div className="w-full md:w-40">
                                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-slate-700 dark:text-slate-300">
                                    Filtrar por año de cursado
                                </label>
                                <Select
                                    value={String(anioCursado)}
                                    onValueChange={setAnioCursado}
                                >
                                    <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                        <SelectValue placeholder="Seleccionar año" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                        {Array.from(
                                            { length: data.anio },
                                            (_, index) => {
                                                const anio = index + 1;
                                                return (
                                                    <SelectItem
                                                        key={anio}
                                                        value={String(anio)}
                                                    >
                                                        {anio}º año
                                                    </SelectItem>
                                                );
                                            },
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <CuotasCadeteTable
                            cuotas={cuotas.map(c => ({
                                id: c.id,
                                cuota: c,
                                estado: getEstado(c.id)
                            }))}
                            renderAcciones={(registro) => {
                                const estado = getEstado(registro.cuota.id);
                                return (
                                    <Select
                                        value={String(estado.id)}
                                        onValueChange={(value) => cambiarCuota(registro.cuota.id, Number(value))}
                                    >
                                        <SelectTrigger className="w-48 bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Seleccionar estado" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            {estadoCuotas.map((est) => (
                                                <SelectItem key={est.id} value={String(est.id)}>
                                                    {est.nombre}
                                                </SelectItem>
                                            ))}
                                            <SelectItem value="-1">No asignada</SelectItem>
                                        </SelectContent>
                                    </Select>
                                );
                            }}
                        />
                        
                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                            <Button
                                variant="outline"
                                type="button"
                                asChild
                                className="border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                            >
                                <Link href="/cadetes">Cancelar</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                            >
                                {processing ? "Guardando..." : "Guardar Cadete"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}