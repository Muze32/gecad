import { Link, router } from "@inertiajs/react";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
    ChevronLeft,
    ChevronRight,
    FileSpreadsheet,
    Loader2,
    Plus,
    Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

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
import CadeteTable from "@/components/CadeteTable";

interface Estado {
    nombre: string;
}

interface Cadete {
    id: number;
    apellido: string;
    nombre: string;
    dni: string;
    anio: number;
    estado: Estado;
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
    dni: string;
    apellido: string;
    nombre: string;
    cuotaId: string;
    anio: string;
    estadoId: string;
    orden: string;
    direccion: string;
    porPagina: string;
}

interface Estado {
    id: number;
    nombre: string;
}

interface Props {
    cadetes: CadetesPaginados;
    estados: Estado[];
    filtros: Filtros;
    flash?: {
        success?: string;
    };
}

export default function Index({ cadetes, estados, filtros }: Props) {
    const [dni, setDni] = useState(filtros.dni ?? "");
    const [apellido, setApellido] = useState(filtros.apellido ?? "");
    const [nombre, setNombre] = useState(filtros.nombre ?? "");
    const [anio, setAnio] = useState(filtros.anio || "all");
    const [estadoId, setEstadoId] = useState(filtros.estadoId || "all");
    const [orden, setOrden] = useState(filtros.orden ?? "nombre");
    const [direccion, setDireccion] = useState(filtros.direccion ?? "asc");
    const [porPagina, setPorPagina] = useState(filtros.porPagina ?? 5);
    const { can } = useAuth();

    // 1. Declaramos estados controlados para el modal y la carga del backend
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [idSeleccionado, setIdSeleccionado] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleEliminar = (id: number) => {
        setIdSeleccionado(id);
        setIsModalOpen(true); // Abre el modal de Shadcn de forma controlada
    };

    const ejecutarEliminacion = () => {
        if (!idSeleccionado) return;
        setIsDeleting(true); // Activamos spinner de carga
        router.delete(`/cadetes/${idSeleccionado}`, {
            onSuccess: () => {
                setIsModalOpen(false);
                setIdSeleccionado(null);
            },
            onFinish: () => setIsDeleting(false), // Apagamos spinner
        });
    };

    const aplicarFiltros = (e: FormEvent) => {
        e.preventDefault();

        router.get("/cadetes", {
            dni,
            apellido,
            nombre,
            anio: anio === "all" ? "" : anio,
            estadoId: estadoId === "all" ? "" : estadoId,
            orden,
            direccion,
            porPagina: porPagina,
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
            dni,
            apellido,
            nombre,
            anio: anio === "all" ? "" : anio,
            estadoId: estadoId === "all" ? "" : estadoId,
            orden: campo,
            direccion: nuevaDireccion,
            porPagina: porPagina,
        });
    };

    const handleExportExcel = () => {
        //Creamos la query string basándonos en los filtros actuales de la vista
        //Ignoramos 'porPagina porque el Excel debe bajar todas las filas filtradas, no solo 5 o 10
        const params = new URLSearchParams({
            dni: filtros.dni || "",
            apellido: filtros.apellido || "",
            nombre: filtros.nombre || "",
            anio: filtros.anio || "",
            orden: filtros.orden || "nombre",
            direccion: filtros.direccion || "asc",
        }).toString();

        //Redirección nativa para iniciar la descarga del binario
        window.location.href = `/cadetes/export?${params}`;
    };

    return (
        <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
            {/* Encabezado Principal */}
            <div
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between
gap-4 mb-6"
            >
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                        Cadetes
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Gestión y listado de los cadetes del sistema.
                    </p>
                </div>

                {can("crear cadetes") && (
                    <Button
                        asChild
                        className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                    >
                        <Link href="/cadetes/create">
                            <Plus className="w-4 h-4 mr-2" />
                            Nuevo cadete
                        </Link>
                    </Button>
                )}
            </div>

            {/* SECCIÓN DE FILTROS */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
                <form onSubmit={aplicarFiltros} className="flex flex-col gap-4">
                    {/* Filtros: Texto Libre */}
                    <div className="flex flex-col md:flex-row items-end gap-4">
                        {/* Filtro: Buscar por DNI */}
                        <div className="w-full md:flex-1">
                            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                                Buscar por DNI
                            </label>
                            <div className="relative">
                                <Search className="absolute inset-y-0 left-3 my-auto w-4 h-4 text-gray-400 pointer-events-none" />
                                <Input
                                    type="text"
                                    value={dni}
                                    onChange={(e) => setDni(e.target.value)}
                                    placeholder="Escribe el DNI del cadete"
                                    className="pl-9 bg-gray-50 text-gray-900 border-gray-300 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500"
                                />
                            </div>
                        </div>

                        {/* Filtro: Apellido */}
                        <div className="w-full md:flex-1">
                            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                                Buscar por apellido
                            </label>
                            <div className="relative">
                                <Search className="absolute inset-y-0 left-3 my-auto w-4 h-4 text-gray-400 pointer-events-none" />
                                <Input
                                    type="text"
                                    value={apellido}
                                    onChange={(e) =>
                                        setApellido(e.target.value)
                                    }
                                    placeholder="Escribe el apellido del cadete..."
                                    className="pl-9 bg-gray-50 text-gray-900 border-gray-300 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500"
                                />
                            </div>
                        </div>

                        {/* Filtro: Nombre */}
                        <div className="w-full md:flex-1">
                            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                                Buscar por nombre
                            </label>
                            <div className="relative">
                                <Search className="absolute inset-y-0 left-3 my-auto w-4 h-4 text-gray-400 pointer-events-none" />
                                <Input
                                    type="text"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                    placeholder="Escribe el nombre del cadete..."
                                    className="pl-9 bg-gray-50 text-gray-900 border-gray-300 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-end">
                        {/*Selectores */}
                        <div className="flex grow gap-4">
                            {/* Filtro: Selector de cadetes por año */}
                            <div className="w-full md:w-40">
                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                                    Filtrar por año
                                </label>
                                <Select value={anio} onValueChange={setAnio}>
                                    <SelectTrigger className="w-full bg-gray-50 border-gray-300 text-gray-900">
                                        <SelectValue placeholder="Todos los años" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">
                                            Todos los años
                                        </SelectItem>
                                        <SelectItem value="1">1</SelectItem>
                                        <SelectItem value="2">2 </SelectItem>
                                        <SelectItem value="3">3 </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Filtro: Selector de cadetes por año de cursado */}
                            <div className="w-full md:w-40">
                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                                    Filtrar por estado
                                </label>
                                <Select
                                    value={String(estadoId)}
                                    onValueChange={setEstadoId}
                                >
                                    <SelectTrigger className="w-full bg-gray-50 border-gray-300 text-gray-900">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">
                                            Cualquier estado
                                        </SelectItem>
                                        {estados.map((estado) => (
                                            <SelectItem
                                                key={estado.id}
                                                value={String(estado.id)}
                                            >
                                                {estado.nombre}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Filtro: Selector de Filas por Página */}
                            <div className="w-full md:w-32">
                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                                    Mostrar
                                </label>
                                <Select
                                    value={String(porPagina)}
                                    onValueChange={setPorPagina}
                                >
                                    <SelectTrigger className="w-full bg-gray-50 border-gray-300 text-gray-900">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="5">
                                            5 filas
                                        </SelectItem>
                                        <SelectItem value="10">
                                            10 filas
                                        </SelectItem>
                                        <SelectItem value="20">
                                            20 filas
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            {/* Botón Exportar */}
                            <div className="w-full md:w-auto flex items-center gap-2">
                                <Button
                                    type="submit"
                                    className="w-full md:w-auto bg-cyan-600 hover:bg-cyan-500 text-white shadow"
                                >
                                    <Search className="w-4 h-4 mr-2" />
                                    Buscar
                                </Button>
                                <Button
                                    type="button"
                                    onClick={handleExportExcel}
                                    className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-500 text-white shadow"
                                >
                                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                                    Exportar a Excel
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            {/* Reemplazo estructural de la tabla */}
            {/* Contenedor de la Tabla */}
            <CadeteTable
                cadetes={cadetes.data}
                orden={filtros.orden}
                direccion={filtros.direccion}
                ordenarPor={ordenarPor}
                handleEliminar={handleEliminar}
            ></CadeteTable>

            {/* PIE DE PÁGINA: CONTROL DE PAGINACIÓN ESTILIZADO */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Información de Registros */}
                <p className="text-sm text-muted-foreground text-center sm:text-left">
                    Mostrando{" "}
                    <span className="font-semibold text-slate-600">
                        {cadetes.from ?? 0}{" "}
                    </span>
                    a{" "}
                    <span className="font-semibold text-slate-600">
                        {cadetes.to ?? 0}{" "}
                    </span>
                    de{" "}
                    <span className="font-semibold text-slate-600">
                        {cadetes.total}{" "}
                    </span>
                    cadetes
                </p>

                {/* Botones de Navegación */}
                <div className="flex items-center gap-4">
                    {/* Botón Anterior */}
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={!cadetes.prev_page_url}
                        onClick={() => router.get(cadetes.prev_page_url!)}
                        className="bg-white text-gray-700 hover:bg-gray-50 shadow-xs"
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Anterior
                    </Button>

                    {/* Indicador de Página Actual */}
                    <span className="text-sm text-muted-foreground bg-gray-100/80 border border-gray-200/60 px-3 py-1.5 rounded-lg font-medium">
                        Página{" "}
                        <span className="text-slate-600 font-semibold">
                            {cadetes.current_page}{" "}
                        </span>
                        de{" "}
                        <span className="text-slate-600 font-semibold">
                            {cadetes.last_page}
                        </span>
                    </span>
                    {/* Botón Siguiente */}
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={!cadetes.next_page_url}
                        onClick={() => router.get(cadetes.next_page_url!)}
                        className="bg-white text-gray-700 hover:bg-gray-50 shadow-xs"
                    >
                        Siguiente
                        <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                </div>
            </div>

            <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>¿Eliminar cadete?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Esta acción no se puede deshacer.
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
                                ejecutarEliminacion();
                            }}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            {isDeleting ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" />{" "}
                                    Eliminando...
                                </div>
                            ) : (
                                "Sí, eliminar cadete"
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
