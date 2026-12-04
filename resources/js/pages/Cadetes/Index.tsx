import { Link, router } from "@inertiajs/react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
    ChevronLeft,
    ChevronRight,
    Download,
    FileSpreadsheet,
    Loader2,
    Plus,
    Search,
    RefreshCw,
    Upload,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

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
import CampoFiltroTexto from "@/components/CampoFiltroTexto";

interface Estado {
    id: number;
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
    anio: string;
    estadoId: string;
    desactivados: boolean;
    orden: string;
    direccion: string;
    porPagina: string;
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
    const [desactivados, setDesactivados] = useState(
        filtros.desactivados ?? false,
    );
    const [orden, setOrden] = useState(filtros.orden ?? "nombre");
    const [direccion, setDireccion] = useState(filtros.direccion ?? "asc");
    const [porPagina, setPorPagina] = useState(filtros.porPagina ?? "5");
    const { can } = useAuth();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [idSeleccionado, setIdSeleccionado] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isImporting, setIsImporting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleImportarArchivo = (e: ChangeEvent<HTMLInputElement>) => {
        const archivo = e.target.files?.[0];
        if (!archivo) return;

        setIsImporting(true);
        router.post(
            "/cadetes/import",
            { archivo },
            {
                forceFormData: true,
                onFinish: () => {
                    setIsImporting(false);
                    if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                    }
                },
            },
        );
    };

    const handleEliminar = (id: number) => {
        setIdSeleccionado(id);
        setIsModalOpen(true);
    };

    const handleHabilitar = (id: number) => {
        router.patch(`/cadetes/${id}/restore`, {}, { preserveScroll: true });
    };

    const ejecutarEliminacion = () => {
        if (!idSeleccionado) return;
        setIsDeleting(true);
        router.delete(`/cadetes/${idSeleccionado}`, {
            onSuccess: () => {
                setIsModalOpen(false);
                setIdSeleccionado(null);
            },
            onFinish: () => setIsDeleting(false),
        });
    };

    const limpiarFiltros = () => {
        setDni("");
        setApellido("");
        setNombre("");
        setAnio("all");
        setEstadoId("all");
        setDesactivados(false);
        router.get("/cadetes");
    };

    const obtenerFiltros = () => ({
        dni,
        apellido,
        nombre,
        anio: anio === "all" ? "" : anio,
        estadoId: estadoId === "all" ? "" : estadoId,
        desactivados,
        orden: orden,
        direccion: direccion,
        porPagina: porPagina,
    });

    const aplicarFiltros = (e: FormEvent) => {
        e.preventDefault();
        router.get("/cadetes", obtenerFiltros());
    };

    const ordenarPor = (campo: string) => {
        let nuevaDireccion = "asc";
        if (orden === campo && direccion === "asc") {
            nuevaDireccion = "desc";
        }
        setOrden(campo);
        setDireccion(nuevaDireccion);

        router.get("/cadetes", {
            ...obtenerFiltros(),
            orden: campo,
            direccion: nuevaDireccion,
        });
    };

    const handleExportExcel = () => {
        const params = new URLSearchParams({
            dni: filtros.dni || "",
            apellido: filtros.apellido || "",
            nombre: filtros.nombre || "",
            anio: filtros.anio || "",
            estadoId: filtros.estadoId || "",
            desactivados: String(filtros.desactivados ?? false),
            orden: filtros.orden || "nombre",
            direccion: filtros.direccion || "asc",
        }).toString();

        window.location.href = `/cadetes/export?${params}`;
    };

    return (
        <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Encabezado Principal */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Cadetes
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Gestión y listado de los cadetes del sistema.
                        </p>
                    </div>

                    {can("descargar reportes") && (
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleExportExcel}
                                className="bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-800 dark:hover:text-emerald-300 shadow-xs"
                            >
                                <FileSpreadsheet className="w-4 h-4 mr-2" />
                                Exportar
                            </Button>

                            {can("crear cadetes") && (
                                <>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".xlsx,.xls,.csv"
                                        className="hidden"
                                        onChange={handleImportarArchivo}
                                    />

                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="shadow-sm"
                                        disabled={isImporting}
                                        onClick={() =>
                                            fileInputRef.current?.click()
                                        }
                                    >
                                        {isImporting ? (
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        ) : (
                                            <Upload className="w-4 h-4 mr-2" />
                                        )}
                                        {isImporting
                                            ? "Importando..."
                                            : "Importar Excel"}
                                    </Button>

                                    <Button
                                        asChild
                                        variant="outline"
                                        className="shadow-sm"
                                    >
                                        <a href="/cadetes/plantilla">
                                            <Download className="w-4 h-4 mr-2" />
                                            Descargar plantilla
                                        </a>
                                    </Button>

                                    <Button
                                        asChild
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                                    >
                                        <Link href="/cadetes/create">
                                            <Plus className="w-4 h-4 mr-2" />
                                            Nuevo cadete
                                        </Link>
                                    </Button>
                                </>
                            )}
                        </div>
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

                    <form
                        onSubmit={aplicarFiltros}
                        className="flex flex-col gap-4"
                    >
                        {/* Filtros: Texto Libre con componentes Input y Label de shadcn */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <CampoFiltroTexto
                                campo="DNI"
                                value={dni}
                                onChange={setDni}
                            ></CampoFiltroTexto>

                            <CampoFiltroTexto
                                campo="apellido"
                                value={apellido}
                                onChange={setApellido}
                            ></CampoFiltroTexto>

                            <CampoFiltroTexto
                                campo="nombre"
                                value={nombre}
                                onChange={setNombre}
                            ></CampoFiltroTexto>
                        </div>

                        <div className="flex flex-col lg:flex-row items-start justify-between gap-4 pt-2">
                            {/* Selectores */}
                            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto grow">
                                <div className="w-full sm:w-44 space-y-1.5">
                                    <Label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                        Filtrar por año
                                    </Label>
                                    <Select
                                        value={anio}
                                        onValueChange={setAnio}
                                    >
                                        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Todos los años" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            <SelectItem value="all">
                                                Todos los años
                                            </SelectItem>
                                            <SelectItem value="1">
                                                1° Año
                                            </SelectItem>
                                            <SelectItem value="2">
                                                2° Año
                                            </SelectItem>
                                            <SelectItem value="3">
                                                3° Año
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="w-full sm:w-44 space-y-1.5">
                                    <Label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                        Filtrar por estado
                                    </Label>
                                    <Select
                                        value={String(estadoId)}
                                        onValueChange={setEstadoId}
                                    >
                                        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Todos los estados" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            <SelectItem value="all">
                                                Todos los estados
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
                                <div className="w-full sm:w-36 space-y-1.5">
                                    <Label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                        Mostrar
                                    </Label>
                                    <Select
                                        value={String(porPagina)}
                                        onValueChange={setPorPagina}
                                    >
                                        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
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
                                {/* Filtro: Mostrar inactivos con shadcn Checkbox */}
                                <div className="w-full sm:w-auto space-y-1.5">
                                    <Label
                                        htmlFor="filtro-inactivos"
                                        className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider"
                                    >
                                        Estado
                                    </Label>
                                    <div className="flex items-center justify-between gap-3 h-9 px-3 bg-background dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md">
                                        <span className="text-sm text-slate-700 dark:text-slate-300 select-none">
                                            Solo desactivados
                                        </span>
                                        <Switch
                                            id="filtro-inactivos"
                                            checked={desactivados}
                                            onCheckedChange={(checked) => {
                                                setDesactivados(checked);
                                                router.get("/cadetes", {
                                                    ...obtenerFiltros(),
                                                    desactivados: checked,
                                                });
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            {/* Botones de Acción */}
                            <div className="flex items-center gap-2 w-full lg:w-auto lg:mt-[22px]">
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

                {/* Tabla de Cadetes */}
                <CadeteTable
                    cadetes={cadetes.data}
                    orden={filtros.orden}
                    direccion={filtros.direccion}
                    ordenarPor={ordenarPor}
                    handleEliminar={handleEliminar}
                    handleHabilitar={handleHabilitar}
                />

                {/* PIE DE PÁGINA: PAGINACIÓN */}
                <div className="bg-white dark:bg-slate-900 px-6 py-4 border border-t-0 border-slate-200 dark:border-slate-800 rounded-b-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground text-center sm:text-left">
                        Mostrando{" "}
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {cadetes.from ?? 0}{" "}
                        </span>
                        a{" "}
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {cadetes.to ?? 0}{" "}
                        </span>
                        de{" "}
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {cadetes.total}{" "}
                        </span>
                        cadetes
                    </p>

                    <div className="flex items-center gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={!cadetes.prev_page_url}
                            onClick={() => router.get(cadetes.prev_page_url!)}
                            className="bg-background dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            Anterior
                        </Button>

                        <span className="text-sm text-muted-foreground bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg font-medium">
                            Página{" "}
                            <span className="text-slate-700 dark:text-slate-200 font-semibold">
                                {cadetes.current_page}{" "}
                            </span>
                            de{" "}
                            <span className="text-slate-700 dark:text-slate-200 font-semibold">
                                {cadetes.last_page}
                            </span>
                        </span>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={!cadetes.next_page_url}
                            onClick={() => router.get(cadetes.next_page_url!)}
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
                            <AlertDialogTitle>
                                ¿Eliminar cadete?
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-muted-foreground">
                                Esta acción no se puede deshacer. Se eliminarán
                                los datos del registro seleccionado.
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
        </div>
    );
}
