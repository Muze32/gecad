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

    const handleExportExcel = () => {
        // Creamos la query string basándonos en los filtros actuales de la vista
        // Ignoramos 'por_pagina' porque el Excel debe bajar todas las filas filtradas, no solo 5 o 10
        const params = new URLSearchParams({
            buscar: filtros.buscar || "",
            materia: filtros.cuota || "",
            orden: filtros.orden || "nombre",
            direccion: filtros.direccion || "asc",
        }).toString();
        // Redirección nativa para iniciar la descarga del binario
        window.location.href = `/cadetes/export?${params}`;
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
                                <button
                                    onClick={handleExportExcel}
                                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-600 rounded-lg shadow hover:bg-emerald-500 transition-colors"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                        />
                                    </svg>
                                    Exportar a Excel
                                </button>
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
