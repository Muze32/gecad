import { Link, useForm } from "@inertiajs/react";
import { FormEvent } from "react";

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

export default function Create({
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

    const getEstadoCuota = (id: number): number => {
        return data.cuotas.find((cuota) => cuota.id === id)!.estado_id;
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
        <div>
            <h1>Editar cadete</h1>

            <form onSubmit={submit}>
                <div>
                    <label>DNI</label>
                    <input
                        type="text"
                        value={data.dni}
                        onChange={(e) => setData("dni", e.target.value)}
                    />
                    {errors.dni && <div>{errors.dni}</div>}
                </div>

                <div>
                    <label>Nombre</label>
                    <input
                        type="text"
                        value={data.nombre}
                        onChange={(e) => setData("nombre", e.target.value)}
                    />
                    {errors.nombre && <div>{errors.nombre}</div>}
                </div>

                <div>
                    <label>Apellido</label>
                    <input
                        type="text"
                        value={data.apellido}
                        onChange={(e) => setData("apellido", e.target.value)}
                    />
                    {errors.apellido && <div>{errors.apellido}</div>}
                </div>

                <div>
                    <label>Email</label>
                    <input
                        type="text"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                    />
                    {errors.email && <div>{errors.email}</div>}
                </div>

                <div>
                    <label>Email tutor</label>
                    <input
                        type="text"
                        value={data.email_tutor}
                        onChange={(e) => setData("email_tutor", e.target.value)}
                    />
                    {errors.email_tutor && <div>{errors.email_tutor}</div>}
                </div>

                <div>
                    <label>Telefono</label>
                    <input
                        type="tel"
                        value={data.telefono}
                        onChange={(e) => setData("telefono", e.target.value)}
                    />
                    {errors.telefono && <div>{errors.telefono}</div>}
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
                            setData("estado_id", Number(e.target.value))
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
                    {errors.estado_id && <div>{errors.estado_id}</div>}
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

                <button type="submit" disabled={processing}>
                    {processing ? "Guardando..." : "Guardar"}
                </button>
            </form>
            <Link href="/cadetes">Volver</Link>
        </div>
    );
}
