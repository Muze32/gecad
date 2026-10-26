import { Link, router } from "@inertiajs/react";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
    ChevronLeft,
    ChevronRight,
    Eye,
    FileSpreadsheet,
    Loader2,
    Pencil,
    Plus,
    Search,
    Trash2,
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
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowUpDown, ArrowDown } from "lucide-react";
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
import FlashMessage from "@/components/FlashMessage";

interface Cuota {
    id: number;
    periodo: string;
}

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
    cuotaId: string;
    orden: string;
    direccion: string;
    porPagina: string;
}

interface Props {
    cadetes: CadetesPaginados;
    cuotas: Cuota[];
    filtros: Filtros;
    flash?: {
        success?: string;
    };
}

export default function Index({ cadetes, cuotas, filtros }: Props) {
    const [buscar, setBuscar] = useState(filtros.buscar ?? "");
    const [cuotaId, setCuotaId] = useState(filtros.cuotaId ?? "");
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
            buscar,
            cuotaId,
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
            buscar,
            cuotaId,
            orden: campo,
            direccion: nuevaDireccion,
            porPagina: porPagina,
        });
    };

    const handleExportExcel = () => {
        //Creamos la query string basándonosen los filtros actuales de la vista
        //Ignoramos 'porPagina porque el Excel debe bajar todas las filas filtradas, no solo 5 o 10
        const params = new URLSearchParams({
            buscar: filtros.buscar || "",
            cuota: filtros.cuotaId || "",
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
                <form
                    onSubmit={aplicarFiltros}
                    className="flex flex-col md:flex-row items-end gap-4"
                >
                    {/* Filtro: Texto Libre */}
                    <div className="w-full md:flex-1">
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                            Buscar por término
                        </label>
                        <div className="relative">
                            <Search className="absolute inset-y-0 left-3 my-auto w-4 h-4 text-gray-400 pointer-events-none" />
                            <Input
                                type="text"
                                value={buscar}
                                onChange={(e) => setBuscar(e.target.value)}
                                placeholder="Escribe el nombre o código..."
                                className="pl-9 bg-gray-50 text-gray-900 border-gray-300 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Filtro: Selector de cuota */}
                    <div className="w-full md:w-64">
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                            Filtrar por cuota
                        </label>
                        <Select
                            value={cuotaId}
                            onValueChange={(value) =>
                                setCuotaId(value === "all" ? "" : value)
                            }
                        >
                            <SelectTrigger className="w-full bg-gray-50 border-gray-300 text-gray-900">
                                <SelectValue placeholder="Todas las cuotas" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    Todas las cuotas
                                </SelectItem>
                                {cuotas.map((cuota) => (
                                    <SelectItem
                                        key={cuota.id}
                                        value={String(cuota.id)}
                                    >
                                        {cuota.periodo}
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
                            onValueChange={(value) => setPorPagina(value)}
                        >
                            <SelectTrigger className="w-full bg-gray-50 border-gray-300 text-gray-900">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="5">5 filas</SelectItem>
                                <SelectItem value="10">10 filas</SelectItem>
                                <SelectItem value="20">20 filas</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Botón Exportar */}
                    <div className="w-full md:w-auto flex items-center gap-2">
                        <Button
                            type="button"
                            onClick={handleExportExcel}
                            className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-500 text-white shadow"
                        >
                            <FileSpreadsheet className="w-4 h-4 mr-2" />
                            Exportar a Excel
                        </Button>
                    </div>
                </form>
            </div>

            {/* Reemplazo estructural de la tabla */}
            {/* Contenedor de la Tabla */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <FlashMessage />

                    <Table>
                        <TableHeader className="bg-gray-50">
                            <TableRow>
                                <TableHead
                                    onClick={() => ordenarPor("dni")}
                                    className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none"
                                >
                                    <div className="flex items-center gap-1.5">
                                        <span>DNI</span>
                                        {/* Evaluamos qué icono mostrar según el estado actual */}
                                        {orden !== "dni" ? (
                                            // Si no se está ordenando por este campo, mostramos el icono neutral
                                            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                                        ) : direccion === "asc" ? (
                                            // Si está en ascendente, flecha arriba en un color más oscuro/activo
                                            <ArrowUp className="w-3.5 h-3.5 text-gray-700 font-bold" />
                                        ) : (
                                            // Si está en descendente, flecha abajo activa
                                            <ArrowDown className="w-3.5 h-3.5 text-gray-700 font-bold" />
                                        )}
                                    </div>
                                </TableHead>

                                <TableHead
                                    onClick={() => ordenarPor("nombre")}
                                    className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none"
                                >
                                    <div className="flex items-center gap-1.5">
                                        <span>Nombre</span>
                                        {/* Evaluamos qué icono mostrar según el estado actual */}
                                        {orden !== "nombre" ? (
                                            // Si no se está ordenando por este campo, mostramos el icono neutral
                                            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                                        ) : direccion === "asc" ? (
                                            // Si está en ascendente, flecha arriba en un color más oscuro/activo
                                            <ArrowUp className="w-3.5 h-3.5 text-gray-700 font-bold" />
                                        ) : (
                                            // Si está en descendente, flecha abajo activa
                                            <ArrowDown className="w-3.5 h-3.5 text-gray-700 font-bold" />
                                        )}
                                    </div>
                                </TableHead>

                                <TableHead
                                    className="px-6 py-3.5 text-xs font-semibold text-gray-500
uppercase tracking-wider cursor-pointer select-none"
                                >
                                    <div className="flex items-center gap-1.5">
                                        <span>Cuotas</span>
                                    </div>
                                </TableHead>

                                <TableHead
                                    onClick={() => ordenarPor("estado_id")}
                                    className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none"
                                >
                                    <div className="flex items-center gap-1.5">
                                        <span>Estado</span>
                                        {/* Evaluamos qué icono mostrar según el estado actual */}
                                        {orden !== "estado" ? (
                                            // Si no se está ordenando por este campo, mostramos el icono neutral
                                            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                                        ) : direccion === "asc" ? (
                                            // Si está en ascendente, flecha arriba en un color más oscuro/activo
                                            <ArrowUp className="w-3.5 h-3.5 text-gray-700 font-bold" />
                                        ) : (
                                            // Si está en descendente, flecha abajo activa
                                            <ArrowDown className="w-3.5 h-3.5 text-gray-700 font-bold" />
                                        )}
                                    </div>
                                </TableHead>

                                <TableHead className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none">
                                    <div className="flex justify-center items-center gap-1.5">
                                        <span>Acciones</span>
                                    </div>
                                </TableHead>
                                {/* ... demás cabeceras ... */}
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {cadetes.data.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="h-24 text-center text-sm text-muted-foreground"
                                    >
                                        No hay cadetes registrados en este
                                        momento.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                cadetes.data.map((cadete) => (
                                    <TableRow
                                        key={cadete.id}
                                        className="transition-colors"
                                    >
                                        {/* Código */}
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 hover:text-slate-900">
                                            {cadete.dni}
                                        </TableCell>

                                        {/* Nombre */}
                                        <TableCell className="px-6 py-4 font-medium text-slate-600 hover:text-slate-900">
                                            {cadete.nombre}
                                        </TableCell>

                                        {/* cuotas */}
                                        <TableCell className="px-6 py-4 text-sm max-w-[250px] truncate text-slate-600 hover:text-slate-900">
                                            {cadete.cuotas
                                                .map((cuota) => cuota.periodo)
                                                .join(",")}
                                        </TableCell>

                                        {/* Estado */}
                                        <TableCell className="px-6 py-4">
                                            {/*BUG:En badge en lugar de link iba success pero la consola tira error. Averiguar.*/}

                                            <Badge
                                                variant={
                                                    cadete.estado.nombre
                                                        ? "outline"
                                                        : "destructive"
                                                }
                                                className={`gap-1.5 font-medium shadow-none ${cadete.estado.nombre ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-50" : "bg-red-50 text-red-700 border-red-200 hover:bg-red-50"}`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${
                                                        cadete.estado.nombre
                                                            ? "bg-emerald-500"
                                                            : "bg-red-500"
                                                    }`}
                                                />
                                                {cadete.estado.nombre}
                                            </Badge>
                                        </TableCell>

                                        {/* Acciones */}
                                        <TableCell className="px-6 py-4 text-right whitespace-nowrap">
                                            <div className="flex items-center justify-end gap-1.5">
                                                {/* Botón Ver */}
                                                {can("ver cadetes") && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 text-slate-600 hover:text-slate-900"
                                                        title="Ver detalles de la cadete"
                                                    >
                                                        <Link
                                                            href={`/cadetes/${cadete.id}`}
                                                        >
                                                            <Eye className="w-4 h-4 mr-1.5" />
                                                            Ver
                                                        </Link>
                                                    </Button>
                                                )}

                                                {/* Botón Editar */}
                                                {can("editar cadetes") && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50"
                                                        title="Editar cadete"
                                                    >
                                                        <Link
                                                            href={`/cadetes/${cadete.id}/edit`}
                                                        >
                                                            <Pencil className="w-4 h-4 mr-1.5" />
                                                            Editar
                                                        </Link>
                                                    </Button>
                                                )}

                                                {/* Botón Eliminar */}
                                                {can("eliminar cadetes") && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleEliminar(
                                                                cadete.id,
                                                            )
                                                        }
                                                        className="h-8 cursor-pointer text-red-600 hover:text-red-900 hover:bg-red-50"
                                                        title="Eliminar cadete"
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-1.5" />
                                                        Eliminar
                                                    </Button>
                                                )}
                                                {/* Agregar PDF */}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {/* PIE DE PÁGINA: CONTROL DE PAGINACIÓN ESTILIZADO */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Información de Registros */}
                <p className="text-sm text-muted-foreground text-center sm:text-left">
                    Mostrando{" "}
                    <span className="font-semibold text-slate-600">
                        {cadetes.from ?? 0}
                    </span>{" "}
                    a{" "}
                    <span className="font-semibold text-slate-600">
                        {cadetes.to ?? 0}
                    </span>{" "}
                    de{" "}
                    <span className="font-semibold text-slate-600">
                        {cadetes.total}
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
                            {cadetes.current_page}
                        </span>{" "}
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
