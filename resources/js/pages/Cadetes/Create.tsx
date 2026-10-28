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
import { Label } from "@/components/ui/label";

interface Cuota {
    id: number;
    anio_cursado: number;
    fecha_vencimiento: string;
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
    cuotas: Cuota[];
    tutores: Tutor[];
}

export default function Create({
    estadoCadetes,
    estadoCuotas,
    cuotas,
    tutores,
}: Props) {
    const idPendiente = estadoCuotas.find(
        (estado) => estado.nombre === "Pendiente",
    )!.id;

    const { data, setData, post, processing, errors } = useForm({
        dni: "",
        apellido: "",
        nombre: "",
        email: "",
        telefono: "",
        direccion_real: "",
        direccion_cursado: "",
        anio: 1,
        estado_id: estadoCadetes[0].id,
        tutor_id: tutores[0].id,
        cuotas: cuotas.map((cuota) => ({
            id: cuota.id,
            estado_id: idPendiente,
        })),
    });

    const getEstadoCuota = (id: number): string => {
        const estado = data.cuotas.find((cuota) => cuota.id === id)!.estado_id;

        return String(estado);
    };

    const cambiarCuota = (id: number, estado_id: number): void => {
        const nuevasCuotas = data.cuotas.map((cuota) =>
            cuota.id === id ? { ...cuota, estado_id } : cuota,
        );

        setData("cuotas", nuevasCuotas);
    };

    const capitalizeFirstLetter = (val: string): string => {
        return val.charAt(0).toUpperCase() + val.slice(1);
    };

    const formatearFecha = (fechaString: string): string => {
        const fecha = new Date(fechaString);

        const monthString = new Intl.DateTimeFormat("es-AR", {
            month: "long",
        }).format(fecha);

        return capitalizeFirstLetter(monthString);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post("/cadetes");
    };

    return (
        <>
            <Head title="Nuevo Cadete" />

            <div className="flex-1 space-y-6 p-8 pt-6 max-w-2xl mx-auto">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/cadetes">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Nuevo Cadete
                        </h2>
                        <p className="text-muted-foreground">
                            Registrar un nuevo cadete en el sistema.
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <UserPlus className="h-5 w-5 text-muted-foreground" />
                            Datos del cadete
                        </CardTitle>
                        <CardDescription>
                            Complete los campos obligatorios para dar el alta.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-4">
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
                                        Numero de telefono
                                    </label>
                                    <input
                                        type="tel"
                                        value={data.telefono}
                                        placeholder="nombre@universidad.edu.ar"
                                        onChange={(e) =>
                                            setData("telefono", e.target.value)
                                        }
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-400">
                                            {errors.telefono}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/*Direcciones*/}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/*Direcion durante el cursado */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
                                        Direccion
                                    </label>
                                    <input
                                        type="text"
                                        value={data.direccion_real}
                                        placeholder="nombre@universidad.edu.ar"
                                        onChange={(e) =>
                                            setData(
                                                "direccion_real",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-400">
                                            {errors.direccion_real}
                                        </p>
                                    )}
                                </div>

                                {/*Direccion durante el cursado*/}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
                                        Direccion durante el cursado
                                    </label>
                                    <input
                                        type="text"
                                        value={data.direccion_cursado}
                                        placeholder="nombre@universidad.edu.ar"
                                        onChange={(e) =>
                                            setData(
                                                "direccion_cursado",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-400">
                                            {errors.direccion_cursado}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/*Selects */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                                    <Label>Año</Label>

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

                            {/*Cuotas */}
                            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
                                {cuotas.map((cuota) => (
                                    <span key={cuota.id}>
                                        <Label>{formatearFecha(cuota.fecha_vencimiento)} - {cuota.anio_cursado}°er año</Label>

                                        <Select
                                            value={getEstadoCuota(cuota.id)}
                                            onValueChange={(estado_id) =>
                                                cambiarCuota(
                                                    cuota.id,
                                                    Number(estado_id),
                                                )
                                            }
                                        >
                                            <SelectTrigger className="h-10">
                                                <SelectValue placeholder="Seleccionar estado" />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {estadoCuotas.map((estado) => (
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
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-border">
                                <Button variant="outline" type="button" asChild>
                                    <Link href="/cadetes">Cancelar</Link>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing
                                        ? "Guardando..."
                                        : "Guardar Cadete"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
