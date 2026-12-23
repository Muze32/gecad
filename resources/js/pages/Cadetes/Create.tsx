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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import CuotasCadeteTable from "@/components/CuotasCadeteTable";
import { Cuota, Estado, Tutor } from "@/types";
import ObservacionesCard from "@/components/ObservacionesCard";

interface Props {
    estadoCadetes: Estado[];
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
        observaciones: "",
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

    const marcarAnioComoPendiente = () => {
        const estadoPendienteId =
            estadoCuotas.find((est) => est.nombre === "Pendiente")
                ?.id ?? -1; 

        const nuevasCuotas = [...data.cuotas];

        cuotas.forEach((cuotaItem) => {
            const index = nuevasCuotas.findIndex((c) => c.id === cuotaItem.id);
            if (index >= 0) {
                nuevasCuotas[index].estado_id = estadoPendienteId;
            } else {
                nuevasCuotas.push({
                    id: cuotaItem.id,
                    estado_id: estadoPendienteId,
                });
            }
        });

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
                                    Complete los campos obligatorios para dar el
                                    alta.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* DNI */}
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

                                {/* Correo y teléfono */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="email">
                                            Correo Electrónico
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            placeholder="nombre@universidad.edu.ar"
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
                                        <Label htmlFor="direccion_real">
                                            Dirección real
                                        </Label>
                                        <Input
                                            id="direccion_real"
                                            type="text"
                                            value={data.direccion_real}
                                            placeholder="Calle Principal 123"
                                            onChange={(e) =>
                                                setData(
                                                    "direccion_real",
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        {errors.direccion_real && (
                                            <p className="text-xs text-red-400">
                                                {errors.direccion_real}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="direccion_cursado">
                                            Dirección durante el cursado
                                        </Label>
                                        <Input
                                            id="direccion_cursado"
                                            type="text"
                                            value={data.direccion_cursado}
                                            placeholder="Calle Universitaria 456"
                                            onChange={(e) =>
                                                setData(
                                                    "direccion_cursado",
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        {errors.direccion_cursado && (
                                            <p className="text-xs text-red-400">
                                                {errors.direccion_cursado}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Selects */}
                                <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-2">
                                    <div className="space-y-1.5 w-full sm:w-44">
                                        <Label className="text-slate-700 dark:text-slate-300">
                                            Año del cadete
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
                                                <SelectItem value="1">
                                                    1° año
                                                </SelectItem>
                                                <SelectItem value="2">
                                                    2° año
                                                </SelectItem>
                                                <SelectItem value="3">
                                                    3° año
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-1.5 w-full sm:w-80">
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
                                                        key={tutor.id}
                                                        value={String(tutor.id)}
                                                    >
                                                        {tutor.apellido}{" "}
                                                        {tutor.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-1.5 w-full sm:w-64">
                                        <Label className="text-slate-700 dark:text-slate-300">
                                            Situación académica
                                        </Label>
                                        <Select
                                            value={String(data.estado_id)}
                                            onValueChange={(val) =>
                                                setData(
                                                    "estado_id",
                                                    Number(val),
                                                )
                                            }
                                        >
                                            <SelectTrigger className="h-10 bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                                <SelectValue placeholder="Seleccionar estado" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                                {estadoCadetes.map((estado) => (
                                                    <SelectItem
                                                        key={estado.id}
                                                        value={String(
                                                            estado.id,
                                                        )}
                                                    >
                                                        {estado.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <ObservacionesCard
                            id="create-cadete-observaciones"
                            value={data.observaciones}
                            onChange={(val) => setData("observaciones", val)}
                            error={errors.observaciones}
                            descripcion="Notas internas, acuerdos de pago o aclaraciones sobre el cadete."
                            placeholder="Ej: Solicitud de prórroga en cuota de marzo, ajuste por IPC pendiente..."
                        />

                        {/* Encabezado cuotas con botón de acción rápida */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                    Cuotas del cadete
                                </h2>
                                <p className="text-muted-foreground">
                                    Visualize las cuotas del {anioCursado}°er
                                    año del cadete.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row items-end gap-3 w-full sm:w-auto">
                                {/* Botón de cambio rápido con un div espaciador invisible arriba para igualar altura */}
                                <div className="w-full sm:w-auto">
                                    <div
                                        className="h-5 mb-1.5 hidden sm:block"
                                        aria-hidden="true"
                                    ></div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="w-full sm:w-auto h-10 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                                        onClick={marcarAnioComoPendiente}
                                    >
                                        Marcar {anioCursado}º año como pendiente
                                    </Button>
                                </div>

                                <div className="w-full sm:w-40">
                                    <Label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-slate-700 dark:text-slate-300">
                                        Filtrar por año
                                    </Label>
                                    <Select
                                        value={String(anioCursado)}
                                        onValueChange={setAnioCursado}
                                    >
                                        <SelectTrigger className="w-full h-10 bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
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
                        </div>

                        <CuotasCadeteTable
                            cuotas={cuotas.map((c) => ({
                                id: c.id,
                                cuota: c,
                                estado: getEstado(c.id),
                            }))}
                            renderAcciones={(registro) => {
                                const estado = getEstado(registro.cuota.id);
                                return (
                                    <Select
                                        value={String(estado.id)}
                                        onValueChange={(value) =>
                                            cambiarCuota(
                                                registro.cuota.id,
                                                Number(value),
                                            )
                                        }
                                    >
                                        <SelectTrigger className="w-48 bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Seleccionar estado" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            {estadoCuotas.map((est) => (
                                                <SelectItem
                                                    key={est.id}
                                                    value={String(est.id)}
                                                >
                                                    {est.nombre}
                                                </SelectItem>
                                            ))}
                                            <SelectItem value="-1">
                                                No asignada
                                            </SelectItem>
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
