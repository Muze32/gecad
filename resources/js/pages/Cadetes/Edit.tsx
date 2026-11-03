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
import EditCuotasTable from "@/components/EditCuotasTable";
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

interface CuotaCadete {
    id: number;
    cuota_id: number;
    cuota: Cuota;
    estado_id: number;
    estado: Estado;
    fecha_pago: string | null;
}

interface Cadete {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    email: string;
    telefono: string;
    direccion_cursado: string;
    direccion_real: string;
    anio: number;
    estado_id: number;
    tutor_id: number;
    cuotas_cadete: CuotaCadete[];
}

interface Props {
    cadete: Cadete;
    estadoCuotas: Estado[];
    estadoCadetes: Estado[];
    tutores: Tutor[];
    cuotasCadeteAgrupadas: Record<string, CuotaCadete[]>;
}

export default function Edit({
    cadete,
    estadoCuotas,
    estadoCadetes,
    tutores,
    cuotasCadeteAgrupadas,
}: Props) {
    const [anioCursado, setAnioCursado] = useState<string>(String(cadete.anio));
    const cuotasCadete = cuotasCadeteAgrupadas[anioCursado] ?? [];
    const idPendiente = estadoCuotas.length;

    const { data, setData, put, processing, errors } = useForm({
        dni: cadete.dni,
        apellido: cadete.apellido,
        nombre: cadete.nombre,
        email: cadete.email,
        telefono: cadete.telefono,
        direccion_cursado: cadete.direccion_cursado,
        direccion_real: cadete.direccion_real,
        anio: cadete.anio,
        estado_id: cadete.estado_id,
        tutor_id: cadete.tutor_id,
        cuotas: cadete.cuotas_cadete.map((registro) => ({
            id: registro.cuota_id,
            estado_id: registro.estado_id,
        })),
    });

    const getEstadoCuota = (id: number): string => {
        const estado =
            data.cuotas.find((cuota) => cuota.id === id)?.estado_id ??
            idPendiente;

        return String(estado);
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

    // 1. Declaramos estados controlados para el modal y la carga del backend
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleting, setIsCreating] = useState(false);

    const handleCrearCuotasFaltantes = () => {
        setIsModalOpen(true); // Abre el modal de Shadcn de forma controlada
    };

    const crearCuotasFaltantes = () => {
        setIsCreating(true); // Activamos spinner de carga

        router.put(
            `/cadetes/${cadete.id}/generate`,
            { anio_cursado: anioCursado }, // Enviamos el año activo en el selector
            {
                onSuccess: () => {
                    setIsModalOpen(false); // Cierra el modal al tener éxito
                },
                onFinish: () => {
                    setIsCreating(false); // Apaga el spinner pase lo que pase
                },
            },
        );
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(`/cadetes/${cadete.id}`);
    };

    return (
        <>
            <Head title="Editar Cadete" />

            <div className="flex-1 space-y-6 p-8 pt-6 max-w-5xl mx-auto">
                {/*Encabezado */}
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/cadetes">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Editar Cadete
                        </h2>
                        <p className="text-muted-foreground">
                            Editar un cadete en el sistema.
                        </p>
                    </div>
                </div>

                {/* El formulario abarca toda la tarjeta de datos y la tabla de cuotas para enviar todo junto */}
                <form onSubmit={submit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <UserPlus className="h-5 w-5 text-muted-foreground" />
                                Datos del cadete
                            </CardTitle>
                            <CardDescription>
                                Complete los campos obligatorios para
                                actualizar.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/*DNI */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium">
                                    DNI
                                </label>
                                <input
                                    type="text"
                                    value={data.dni}
                                    placeholder="Ej: 38123456"
                                    onChange={(e) =>
                                        setData("dni", e.target.value)
                                    }
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                />
                                {errors.dni && (
                                    <p className="text-xs text-red-400">
                                        {errors.dni}
                                    </p>
                                )}
                            </div>

                            {/*Apellido y nombre*/}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
                                        Apellido
                                    </label>
                                    <input
                                        type="text"
                                        value={data.apellido}
                                        placeholder="Ej: Gomez"
                                        onChange={(e) =>
                                            setData("apellido", e.target.value)
                                        }
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.apellido && (
                                        <p className="text-xs text-red-400">
                                            {errors.apellido}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
                                        Nombre
                                    </label>
                                    <input
                                        type="text"
                                        value={data.nombre}
                                        placeholder="Ej: Juan Manuel"
                                        onChange={(e) =>
                                            setData("nombre", e.target.value)
                                        }
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.nombre && (
                                        <p className="text-xs text-red-400">
                                            {errors.nombre}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/*Correo y telefono*/}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
                                        Correo Electrónico
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        placeholder="nombre@universidad.edu.ar"
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-400">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
                                        Número de teléfono
                                    </label>
                                    <input
                                        type="tel"
                                        value={data.telefono}
                                        placeholder="Ej: 3871234567"
                                        onChange={(e) =>
                                            setData("telefono", e.target.value)
                                        }
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {/* Corregido el error que mostraba errors.email aquí */}
                                    {errors.telefono && (
                                        <p className="text-xs text-red-400">
                                            {errors.telefono}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/*Direcciones*/}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
                                        Dirección real
                                    </label>
                                    <input
                                        type="text"
                                        value={data.direccion_real}
                                        placeholder="Calle Falsa 123"
                                        onChange={(e) =>
                                            setData(
                                                "direccion_real",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.direccion_real && (
                                        <p className="text-xs text-red-400">
                                            {errors.direccion_real}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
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
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.direccion_cursado && (
                                        <p className="text-xs text-red-400">
                                            {errors.direccion_cursado}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/*Selects */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                                {/*Estado del cadete*/}
                                <div className="space-y-2">
                                    <Label>Estado del cadete</Label>
                                    <Select
                                        value={String(data.estado_id)}
                                        onValueChange={(estado_id) =>
                                            setData(
                                                "estado_id",
                                                Number(estado_id),
                                            )
                                        }
                                    >
                                        <SelectTrigger className="h-10">
                                            <SelectValue placeholder="Seleccionar estado" />
                                        </SelectTrigger>
                                        <SelectContent>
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

                                {/*Año*/}
                                <div className="space-y-2">
                                    <Label>Año del cadete</Label>
                                    <Select
                                        value={String(data.anio)}
                                        onValueChange={(anio) =>
                                            setData("anio", Number(anio))
                                        }
                                    >
                                        <SelectTrigger className="h-10">
                                            <SelectValue placeholder="Seleccionar año" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">1</SelectItem>
                                            <SelectItem value="2">2</SelectItem>
                                            <SelectItem value="3">3</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/*Tutor*/}
                                <div className="space-y-2">
                                    <Label>Tutor del cadete</Label>
                                    <Select
                                        value={String(data.tutor_id)}
                                        onValueChange={(tutor_id) =>
                                            setData(
                                                "tutor_id",
                                                Number(tutor_id),
                                            )
                                        }
                                    >
                                        <SelectTrigger className="h-10">
                                            <SelectValue placeholder="Seleccionar tutor" />
                                        </SelectTrigger>
                                        <SelectContent>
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
                            </div>
                        </CardContent>
                    </Card>

                    {/*Encabezado cuotas */}
                    <div className="flex justify-between">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">
                                Cuotas del cadete
                            </h2>
                            <p className="text-muted-foreground">
                                Visualize las cuotas del {anioCursado}°er año
                                del cadete.
                            </p>
                        </div>

                        {/* Filtro: Selector de cuotas por año de cursado */}
                        <div className="w-full md:w-40">
                            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                                Filtrar por año de cursado
                            </label>
                            <Select
                                value={String(anioCursado)}
                                onValueChange={setAnioCursado}
                            >
                                <SelectTrigger className="w-full bg-gray-50 border-gray-300">
                                    <SelectValue placeholder="Seleccionar año" />
                                </SelectTrigger>
                                <SelectContent>
                                    {Array.from(
                                        { length: cadete.anio },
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

                    {/* Tabla de cuotas */}
                    <EditCuotasTable
                        cuotasCadete={cuotasCadete}
                        estadoCuotas={estadoCuotas}
                        getEstadoCuota={getEstadoCuota}
                        cambiarCuota={cambiarCuota}
                        handleGenerarCuotas={handleCrearCuotasFaltantes}
                    />

                    {/* Botones de acción ahora están DENTRO del form */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-border">
                        <Button variant="outline" type="button" asChild>
                            <Link href="/cadetes">Cancelar</Link>
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? "Guardando..." : "Guardar Cadete"}
                        </Button>
                    </div>
                </form>

                <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                ¿Generar cuotas faltantes?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                El cadete actual no cuenta con las cuotas del
                                año seleccionado, se recomienda crear dichas
                                cuotas.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter>
                            <AlertDialogCancel disabled={isDeleting}>
                                Volver
                            </AlertDialogCancel>
                            <AlertDialogAction
                                disabled={isDeleting}
                                onClick={(e) => {
                                    e.preventDefault();
                                    crearCuotasFaltantes();
                                }}
                                className="bg-emerald-600 hover:bg-emerald-500"
                            >
                                {isDeleting ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="w-4 h-4 animate-spin" />{" "}
                                        Generando cuotas...
                                    </div>
                                ) : (
                                    "Sí, generar cuotas faltantes"
                                )}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </>
    );
}
