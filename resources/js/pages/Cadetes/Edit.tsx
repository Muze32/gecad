import { Head, Link, useForm } from "@inertiajs/react";
import { type FormEvent } from "react";
import { ArrowLeft, UserCheck } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Cuota {
    id: number;
    periodo: string;
}

interface CuotaCadete {
    id: number;
    estado_id: number;
    cuota_id: number;
}

interface EstadoCadete {
    id: number;
    nombre: string;
}

interface EstadoCuota {
    id: number;
    nombre: string;
}

interface Cadete {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    email: string;
    email_tutor: string;
    anio: number;
    telefono: string;
    estado_id: number;
    cuotas_cadete: CuotaCadete[];
}

interface Props {
    cadete: Cadete;
    estadoCadetes: EstadoCadete[];
    cuotas: Cuota[];
    estadoCuotas: EstadoCuota[];
}

export default function Edit({
    cadete,
    estadoCadetes,
    cuotas,
    estadoCuotas,
}: Props) {
    const { data, setData, put, processing, errors } = useForm({
        dni: cadete.dni,
        apellido: cadete.apellido,
        nombre: cadete.nombre,
        email: cadete.email,
        email_tutor: cadete.email_tutor,
        telefono: cadete.telefono,
        anio: cadete.anio,
        estado_id: cadete.estado_id,
        cuotas: cadete.cuotas_cadete.map((registro) => ({
            id: registro.cuota_id,
            estado_id: registro.estado_id,
        })),
    });

    /*FIXME: Al mostrar todas las cuotas en algunas no es posible definir el estado 
    accediendo a la relacion CuotaEstado. Actualmente esta hardcodeado para funcionar
    */
    const getEstadoCuota = (id: number) => {
        return data.cuotas.find((cuota) => cuota.id === id)?.estado_id ?? "Pendiente";
    };

    const cambiarCuota = (id: number, estado_id: number) => {
        setData(
            "cuotas",
            data.cuotas.map((cuota) => {
                if (cuota.id === id) {
                    return { ...cuota, estado_id };
                }

                return cuota;
            }),
        );
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(`/cadetes/${cadete.id}`);
    };

    return (
        <>
            <Head title={`Editar ${cadete.apellido}`} />

            <div className="flex-1 space-y-6 p-8 pt-6 max-w-2xl mx-auto">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/cadetes">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Editar cadete
                        </h2>
                        <p className="text-muted-foreground">
                            Modificando datos de {cadete.apellido},{" "}
                            {cadete.nombre}
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <UserCheck className="h-5 w-5 text-muted-foreground" />
                            Actualización de Datos
                        </CardTitle>
                        <CardDescription>
                            Actualice los campos requeridos del cadete.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium">
                                    DNI
                                </label>
                                <input
                                    type="text"
                                    value={data.dni}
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

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">
                                        Apellido
                                    </label>
                                    <input
                                        type="text"
                                        value={data.apellido}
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

                            <div className="space-y-1.5">
                                <label className="text-sm font-medium">
                                    Correo Electrónico
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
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
                                    Correo Electrónico tutor
                                </label>
                                <input
                                    type="email"
                                    value={data.email_tutor}
                                    onChange={(e) =>
                                        setData("email_tutor", e.target.value)
                                    }
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                />
                                {errors.email_tutor && (
                                    <p className="text-xs text-red-400">
                                        {errors.email_tutor}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-medium">
                                    Telefono
                                </label>
                                <input
                                    type="tel"
                                    value={data.telefono}
                                    onChange={(e) =>
                                        setData("telefono", e.target.value)
                                    }
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                />
                                {errors.telefono && (
                                    <p className="text-xs text-red-400">
                                        {errors.telefono}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label>Año</label>
                                <select
                                    value={data.anio}
                                    onChange={(e) =>
                                        setData("anio", Number(e.target.value))
                                    }
                                >
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                </select>
                                {errors.anio && <div>{errors.anio}</div>}
                            </div>

                            <div>
                                <label>Estado</label>

                                <select
                                    value={data.estado_id}
                                    onChange={(e) =>
                                        setData(
                                            "estado_id",
                                            Number(e.target.value),
                                        )
                                    }
                                >
                                    {estadoCadetes.map((estadoCadete) => (
                                        <option
                                            value={estadoCadete.id}
                                            key={estadoCadete.id}
                                        >
                                            {estadoCadete.nombre}
                                        </option>
                                    ))}
                                </select>
                                {errors.estado_id && (
                                    <div>{errors.estado_id}</div>
                                )}
                            </div>

                            <div>
                                <h2>Cuotas</h2>
                                {cuotas.map((cuota) => (
                                    <div key={cuota.id}>
                                        <label>{cuota.periodo}</label>
                                        <select
                                            value={getEstadoCuota(cuota.id)}
                                            onChange={(e) =>
                                                cambiarCuota(
                                                    cuota.id,
                                                    Number(e.target.value),
                                                )
                                            }
                                        >
                                            {estadoCuotas.map((estadoCuota) => (
                                                <option
                                                    value={estadoCuota.id}
                                                    key={estadoCuota.id}
                                                >
                                                    {estadoCuota.nombre}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                ))}
                                {errors.cuotas && <div>{errors.cuotas}</div>}
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-border">
                                <Button variant="outline" type="button" asChild>
                                    <Link href="/cadetes">Cancelar</Link>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing
                                        ? "Actualizando..."
                                        : "Actualizar cadete"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
