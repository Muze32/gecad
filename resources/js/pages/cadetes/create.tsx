import { Link, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";

interface EstadoCadete {
    id: number;
    estado: string;
}

interface Props {
    estadoCadetes: EstadoCadete[];
}

export default function Create({ estadoCadetes }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        dni: "",
        apellido: "",
        nombre: "",
        email: "",
        email_tutor: "",
        telefono: "",
        anio: 1,
        estado_id: estadoCadetes[0].id,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post("/cadetes");
    };

    return (
        <div>
            <h1>Nuevo cadete</h1>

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
                        onChange={(e) => setData("anio", Number(e.target.value))}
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
                        onChange={(e) => setData("estado_id", Number(e.target.value))}
                    >
                        {estadoCadetes.map((estadoCadete) => (
                            <option
                                value={estadoCadete.id}
                                key={estadoCadete.id}
                            >
                                {estadoCadete.estado}
                            </option>
                        ))}
                    </select>
                    {errors.estado_id && <div>{errors.estado_id}</div>}
                </div>

                <button type="submit" disabled={processing}>
                    {processing ? "Guardando..." : "Guardar"}
                </button>
            </form>
            <Link href="/cadetes">Volver</Link>
        </div>
    );
}
