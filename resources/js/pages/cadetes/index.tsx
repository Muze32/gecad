import { Link, router } from "@inertiajs/react";
import { useState, FormEvent } from "react";

interface Cuota {
    id: number;
    periodo: string;
}

interface Cadete {
    id: number;
    apellido: string;
    nombre: string;
    dni: string;
    anio: number;
    cuotas: Cuota[];
}

interface LinkPaginacion {
    url: string | null;
    label: string;
    active: boolean;
}

interface CadetesPaginados {
    data: Cadete[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    prev_page_url: string | null;
    next_page_url: string | null;
    links: LinkPaginacion[];
}

interface Filtros {
    buscar: string;
    cuota: string;
    orden: string;
    direccion: string;
    por_pagina: number;
}

interface Props {
    cadetes: CadetesPaginados;
    cuotas: Cuota[];
    filtros: Filtros;
    flash?: {
        success?: string;
    };
}

export default function Index({ cadetes, cuotas, filtros, flash }: Props) {
    const [buscar, setBuscar] = useState(filtros.buscar ?? "");
    const [cuota, setCuota] = useState(filtros.cuota ?? "");
    const [orden, setOrden] = useState(filtros.orden ?? "nombre");
    const [direccion, setDireccion] = useState(filtros.direccion ?? "asc");
    const [porPagina, setPorPagina] = useState(filtros.por_pagina ?? 5);

    const eliminar = (id: number) => {
        if (confirm("¿Está seguro de eliminar este cadete?")) {
            router.delete(`/cadetes/${id}`);
        }
    };

    const aplicarFiltros = (e: FormEvent) => {
        e.preventDefault();

        router.get("/cadetes", {
            buscar,
            cuota,
            orden,
            direccion,
            por_pagina: porPagina,
        });
    };

    const ordenarPor = (campo: string) => {
        let nuevaDireccion = "asc";
        if (orden === campo && direccion === "asc") {
            nuevaDireccion = "desc";
        }
        setOrden(campo);
        setDireccion(nuevaDireccion);
        router.get("/cadetes", {
            buscar,
            cuota,
            orden: campo,
            direccion: nuevaDireccion,
            por_pagina: porPagina,
        });
    };

    const indicadorOrden = (campo: string) => {
        if (orden !== campo) {
            return "";
        }
        return direccion === "asc" ? " ↑" : " ↓";
    };

    return (
        <div>
            <h1>Cadetes</h1>
            <Link href="/cadetes/create">Nuevo cadete</Link>
            {flash?.success && <div>{flash.success}</div>}
            <form onSubmit={aplicarFiltros}>
                <input
                    type="text"
                    value={buscar}
                    onChange={(e) => setBuscar(e.target.value)}
                    placeholder="Buscar carrera..."
                />
                <select
                    value={cuota}
                    onChange={(e) => setCuota(e.target.value)}
                >
                    <option value="">Todas las cuotas</option>
                    {cuotas.map((cuota) => (
                        <option key={cuota.id} value={cuota.id}>
                            {cuota.periodo}
                        </option>
                    ))}
                </select>
                <button type="submit">Buscar</button>

                <label>
                    Mostrar:
                    <select
                        value={porPagina}
                        onChange={(e) => setPorPagina(Number(e.target.value))}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>
                    filas
                </label>
            </form>
            <table>
                <thead>
                    <tr>
                        <th onClick={() => ordenarPor("dni")}>
                            DNI{indicadorOrden("dni")}
                        </th>
                        <th onClick={() => ordenarPor("nombre")}>
                            Nombre{indicadorOrden("nombre")}
                        </th>
                        <th onClick={() => ordenarPor("anio")}>
                            Año{indicadorOrden("anio")}
                        </th>
                        <th>Cuotas</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {cadetes.data.map((cadete) => (
                        <tr key={cadete.id}>
                            <td>{cadete.dni}</td>
                            <td>{cadete.apellido + cadete.nombre}</td>
                            <td>{cadete.anio}</td>
                            <td>
                                {cadete.cuotas
                                    .map((cuota) => cuota.periodo)
                                    .join(", ")}
                            </td>
                            <td>
                                <Link href={`/cadetes/${cadete.id}  `}>
                                    Ver cadete
                                </Link>
                                {" | "}
                                <Link href={`/cadetes/${cadete.id}/edit`}>
                                    Editar cadete
                                </Link>
                                {" | "}
                                <button onClick={() => eliminar(cadete.id)}>
                                    Eliminar cadete
                                </button>
                                {" | "}
                                <a
                                    href={`/cadetes/${cadete.id}/ficha`}
                                    title="Descargar ficha del cadete"
                                >
                                    Ficha
                                </a>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p>
                Mostrando {cadetes.from ?? 0} a {cadetes.to ?? 0} de{" "}
                {cadetes.total} cadetes
            </p>

            <div>
                {cadetes.prev_page_url && (
                    <button
                        type="button"
                        onClick={() => router.get(cadetes.prev_page_url!)}
                    >
                        Anterior
                    </button>
                )}
                <span>
                    Página {cadetes.current_page} de {cadetes.last_page}
                </span>
                {cadetes.next_page_url && (
                    <button
                        type="button"
                        onClick={() => router.get(cadetes.next_page_url!)}
                    >
                        Siguiente
                    </button>
                )}
            </div>
        </div>
    );
}
