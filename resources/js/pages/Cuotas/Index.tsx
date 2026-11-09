import { Link, router } from "@inertiajs/react";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
    ChevronLeft,
    ChevronRight,
    Loader2,
    Plus,
    Search,
    RefreshCw,
} from "lucide-react";
import { Label } from "@/components/ui/label";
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
import CuotaTable from "@/components/CuotaTable";

interface Cuota {
    id: number;
    monto: number;
    mes: number;
    anio: number;
    anio_cursado: number;
    fecha_vencimiento: string;
}

interface LinkPaginacion {
    url: string | null;
    label: string;
    active: boolean;
}

interface CuotasPaginadas {
    data: Cuota[];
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
    mes: string;
    anio: string;
    anio_cursado: string;
    orden: string;
    direccion: string;
    porPagina: string;
}

interface Props {
    cuotas: CuotasPaginadas;
    minAnio: number;
    maxAnio: number;
    filtros: Filtros;
}

const MESES = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
];

export default function Index({ cuotas, minAnio, maxAnio, filtros }: Props) {
    const [mes, setMes] = useState(filtros.mes || "all");
    const [anio, setAnio] = useState(filtros.anio || "all");
    const [anio_cursado, setAnioCursado] = useState(filtros.anio_cursado || "all");
    const [orden, setOrden] = useState(filtros.orden ?? "mes");
    const [direccion, setDireccion] = useState(filtros.direccion ?? "asc");
    const [porPagina, setPorPagina] = useState(filtros.porPagina ?? 5);
    const { can } = useAuth();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [idSeleccionado, setIdSeleccionado] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Función auxiliar para empaquetar los filtros limpios
    const obtenerParametrosFiltro = (customOverrides = {}) => ({
        mes: mes === "all" ? "" : mes,
        anio: anio === "all" ? "" : anio,
        anio_cursado: anio_cursado === "all" ? "" : anio_cursado,
        orden,
        direccion,
        porPagina,
        ...customOverrides,
    });

    const handleEliminar = (id: number) => {
        setIdSeleccionado(id);
        setIsModalOpen(true);
    };

    const ejecutarEliminacion = () => {
        if (!idSeleccionado) return;
        setIsDeleting(true);
        router.delete(`/cuotas/${idSeleccionado}`, {
            onSuccess: () => {
                setIsModalOpen(false);
                setIdSeleccionado(null);
            },
            onFinish: () => setIsDeleting(false),
        });
    };

    const aplicarFiltros = (e: FormEvent) => {
        e.preventDefault();
        router.get("/cuotas", obtenerParametrosFiltro(), { preserveState: true });
    };

    const limpiarFiltros = () => {
        setMes("all");
        setAnio("all");
        setAnioCursado("all");
        setOrden("mes");
        setDireccion("asc");
        setPorPagina("5");
        router.get("/cuotas");
    };

    const ordenarPor = (campo: string) => {
        const nuevaDireccion = orden === campo && direccion === "asc" ? "desc" : "asc";
        setOrden(campo);
        setDireccion(nuevaDireccion);

        router.get(
            "/cuotas",
            obtenerParametrosFiltro({ orden: campo, direccion: nuevaDireccion }),
            { preserveState: true }
        );
    };

    return (
        <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Encabezado Principal */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Cuotas
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Gestión y listado de las cuotas del sistema.
                        </p>
                    </div>

                    {can("crear cuotas") && (
                        <Button
                            asChild
                            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                        >
                            <Link href="/cuotas/create">
                                <Plus className="w-4 h-4 mr-2" />
                                Nueva cuota
                            </Link>
                        </Button>
                    )}
                </div>

                {/* SECCIÓN DE FILTROS */}
                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-4 mb-6">
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Filtros de búsqueda
                        </span>
                        <button
                            type="button"
                            onClick={limpiarFiltros}
                            className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                        >
                            <RefreshCw className="w-3 h-3" />
                            Limpiar filtros
                        </button>
                    </div>

                    <form onSubmit={aplicarFiltros} className="flex flex-col gap-4">
                        <div className="flex flex-col lg:flex-row items-end justify-between gap-4 pt-2">
                            {/* Selectores */}
                            <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full lg:w-auto grow">
                                {/* Por mes */}
                                <div className="w-full sm:w-44">
                                    <Label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                        Filtrar por mes
                                    </Label>
                                    <Select value={mes} onValueChange={setMes}>
                                        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Todos los meses" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            <SelectItem value="all">Todos los meses</SelectItem>
                                            {MESES.map((nombreMes, i) => (
                                                <SelectItem key={i} value={String(i + 1)}>
                                                    {nombreMes}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Por año de cursado */}
                                <div className="w-full sm:w-44">
                                    <Label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                        Año de cursado
                                    </Label>
                                    <Select value={anio_cursado} onValueChange={setAnioCursado}>
                                        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Todos los años" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            <SelectItem value="all">Todos los años</SelectItem>
                                            <SelectItem value="1">1° Año</SelectItem>
                                            <SelectItem value="2">2° Año</SelectItem>
                                            <SelectItem value="3">3° Año</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Por año */}
                                <div className="w-full sm:w-44">
                                    <Label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                        Buscar por año
                                    </Label>
                                    <Select value={anio} onValueChange={setAnio}>
                                        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Todos los años" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            <SelectItem value="all">Todos los años</SelectItem>
                                            {Array.from(
                                                { length: Math.max(1, (maxAnio - minAnio) + 1) },
                                                (_, index) => {
                                                    const anioItem = minAnio + index;
                                                    return (
                                                        <SelectItem key={anioItem} value={String(anioItem)}>
                                                            {anioItem}
                                                        </SelectItem>
                                                    );
                                                }
                                            )}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Paginación por página */}
                                <div className="w-full sm:w-36">
                                    <Label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                        Mostrar
                                    </Label>
                                    <Select value={String(porPagina)} onValueChange={setPorPagina}>
                                        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            <SelectItem value="5">5 filas</SelectItem>
                                            <SelectItem value="10">10 filas</SelectItem>
                                            <SelectItem value="20">20 filas</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Botones de Acción */}
                            <div className="flex items-center gap-2 w-full lg:w-auto">
                                <Button
                                    type="submit"
                                    className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 text-white shadow"
                                >
                                    <Search className="w-4 h-4 mr-2" />
                                    Buscar
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Tabla de Cuotas */}
                <CuotaTable
                    cuotas={cuotas.data}
                    orden={filtros.orden}
                    direccion={filtros.direccion}
                    ordenarPor={ordenarPor}
                    handleEliminar={handleEliminar}
                />

                {/* PIE DE PÁGINA: PAGINACIÓN */}
                <div className="bg-white dark:bg-slate-900 px-6 py-4 border border-t-0 border-slate-200 dark:border-slate-800 rounded-b-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground text-center sm:text-left">
                        Mostrando{" "}
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {cuotas.from ?? 0}{" "}
                        </span>
                        a{" "}
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {cuotas.to ?? 0}{" "}
                        </span>
                        de{" "}
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {cuotas.total}{" "}
                        </span>
                        cuotas
                    </p>

                    <div className="flex items-center gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={!cuotas.prev_page_url}
                            onClick={() => router.get(cuotas.prev_page_url!, {}, { preserveState: true })}
                            className="bg-background dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            Anterior
                        </Button>

                        <span className="text-sm text-muted-foreground bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg font-medium">
                            Página{" "}
                            <span className="text-slate-700 dark:text-slate-200 font-semibold">
                                {cuotas.current_page}{" "}
                            </span>
                            de{" "}
                            <span className="text-slate-700 dark:text-slate-200 font-semibold">
                                {cuotas.last_page}
                            </span>
                        </span>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={!cuotas.next_page_url}
                            onClick={() => router.get(cuotas.next_page_url!, {}, { preserveState: true })}
                            className="bg-background dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Siguiente
                            <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                    </div>
                </div>

                {/* MODAL DE ELIMINACIÓN */}
                <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <AlertDialogContent className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
                        <AlertDialogHeader>
                            <AlertDialogTitle>¿Eliminar cuota?</AlertDialogTitle>
                            <AlertDialogDescription className="text-muted-foreground">
                                Esta acción no se puede deshacer. Se eliminarán los datos del registro seleccionado.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter>
                            <AlertDialogCancel
                                disabled={isDeleting}
                                className="bg-background dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                            >
                                Volver
                            </AlertDialogCancel>
                            <AlertDialogAction
                                disabled={isDeleting}
                                onClick={(e) => {
                                    e.preventDefault();
                                    ejecutarEliminacion();
                                }}
                                className="bg-red-600 hover:bg-red-700 text-white"
                            >
                                {isDeleting ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="w-4 h-4 animate-spin" /> Eliminando...
                                    </div>
                                ) : (
                                    "Sí, eliminar cuota"
                                )}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </div>
    );
}