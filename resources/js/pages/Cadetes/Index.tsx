import { Link, router } from "@inertiajs/react";
import { useRef, useState, type ChangeEvent } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
    Download,
    FileSpreadsheet,
    GraduationCap,
    Loader2,
    Plus,
    Search,
    Upload,
} from "lucide-react";
import type { ColumnDef } from "@/types/data-table";
import DataTable from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import TablaPaginacion from "@/components/TablaPaginacion";
import ConfirmarEliminacionModal from "@/components/ConfirmarEliminacionModal";
import { useListadoCrud } from "@/hooks/use-listado-crud";
import PanelFiltros from "@/components/PanelFiltros";
import { FiltroSelectConfig, FiltroTextoConfig } from "@/types/filtros";
import { Cadete, Estado, Paginacion } from "@/types";

interface Filtros {
    dni: string;
    apellido: string;
    nombre: string;
    anio: string;
    estadoId: string;
    situacionEconomica: string;
    soloInactivos: boolean;
    orden: string;
    direccion: string;
    porPagina: string;
}

interface CadetePromocion {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    anio: number;
}

interface Props {
    cadetes: Paginacion<Cadete>;
    estados: Estado[];
    cadetesActivos?: CadetePromocion[];
    filtros: Filtros;
    flash?: {
        success?: string;
    };
}

const MAPA_ESTILOS: Record<string, { badge: string; punto: string }> = {
    // Situación económica
    "al día": {
        badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-900",
        punto: "bg-emerald-500",
    },
    moroso: {
        badge: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-400 dark:border-red-900",
        punto: "bg-red-500",
    },

    // Situación académica
    activo: {
        badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-900",
        punto: "bg-emerald-500",
    },
    graduado: {
        badge: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-400 dark:border-blue-900",
        punto: "bg-blue-500",
    },
    baja: {
        badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-900",
        punto: "bg-amber-500",
    },
};

const COLUMNAS: ColumnDef<Cadete>[] = [
    {
        key: "dni",
        header: "DNI",
        cellClassName:
            "font-mono text-xs text-slate-700 dark:text-slate-300 font-medium",
        cell: (cadete) => cadete.dni,
    },
    {
        key: "apellido_nombre",
        header: "Apellido y nombre",
        sortBy: "nombre",
        cellClassName: "font-medium text-slate-900 dark:text-slate-100",
        cell: (cadete) => `${cadete.apellido}, ${cadete.nombre}`,
    },
    {
        key: "anio",
        header: "Año",
        cellClassName: "font-mono text-xs text-slate-600 dark:text-slate-400",
        cell: (cadete) => `${cadete.anio}° Año`,
    },
    {
        key: "estado_id",
        header: "Sit. Acádemica",
        cell: (cadete) => {
            const nombreEstado = cadete.estado?.nombre ?? "Sin estado";
            const clave = nombreEstado.trim().toLowerCase();
            const estilo = MAPA_ESTILOS[clave] ?? {
                badge: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
                punto: "bg-slate-400",
            };

            return (
                <Badge
                    variant="outline"
                    className={`border gap-1.5 font-medium shadow-none ${estilo.badge}`}
                >
                    <span
                        className={`w-1.5 h-1.5 rounded-full ${estilo.punto}`}
                    />
                    {nombreEstado}
                </Badge>
            );
        },
    },
    {
        key: "situacion_economica",
        header: "Sit. Económica",
        sortable: false,
        cell: (cadete) => {
            const situacion = cadete.situacion_economica ?? "Al día";
            const clave = situacion.trim().toLowerCase();
            const estilo = MAPA_ESTILOS[clave] ?? {
                badge: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
                punto: "bg-slate-400",
            };

            return (
                <Badge
                    variant="outline"
                    className={`border gap-1.5 font-medium shadow-none ${estilo.badge}`}
                >
                    <span
                        className={`w-1.5 h-1.5 rounded-full ${estilo.punto}`}
                    />
                    {situacion}
                </Badge>
            );
        },
    },
];

export default function Index({
    cadetes,
    estados,
    cadetesActivos = [],
    filtros,
}: Props) {
    const {
        filtros: formFiltros,
        setFiltro,
        orden,
        direccion,
        ordenarPor,
        aplicarFiltros,
        limpiarFiltros,
        isModalOpen,
        setIsModalOpen,
        isDeleting,
        abrirModalEliminar,
        confirmarEliminacion,
    } = useListadoCrud({
        baseUrl: "/cadetes",
        defaultOrden: "nombre",
        defaultDireccion: "asc",
        filtrosIniciales: {
            dni: filtros.dni ?? "",
            apellido: filtros.apellido ?? "",
            nombre: filtros.nombre ?? "",
            anio: filtros.anio || "all",
            estadoId: filtros.estadoId || "all",
            situacionEconomica: filtros.situacionEconomica || "all",
            soloInactivos: Boolean(filtros.soloInactivos ?? false),
            porPagina: filtros.porPagina ?? "5",
        },
    });

    const filtrosTexto: FiltroTextoConfig<typeof formFiltros>[] = [
        { key: "dni", label: "DNI" },
        { key: "apellido", label: "apellido" },
        { key: "nombre", label: "nombre" },
    ];

    const filtrosSelect: FiltroSelectConfig<typeof formFiltros>[] = [
        {
            key: "anio",
            label: "Filtrar por año",
            placeholder: "Todos los años",
            options: [
                { value: "all", label: "Todos los años" },
                { value: "1", label: "1° Año" },
                { value: "2", label: "2° Año" },
                { value: "3", label: "3° Año" },
            ],
        },
        {
            key: "estadoId",
            label: "Estado acádemico",
            placeholder: "Todos los estados",
            options: [
                { value: "all", label: "Todos los estados" },
                ...estados.map((e) => ({
                    value: String(e.id),
                    label: e.nombre,
                })),
            ],
        },
        {
            key: "situacionEconomica",
            label: "Estado económico",
            placeholder: "Todos los estados",
            options: [
                { value: "all", label: "Todos los estados" },
                { value: "al dia", label: "Al día" },
                { value: "moroso", label: "Moroso" },
            ],
        },
        {
            key: "porPagina",
            label: "Mostrar",
            className: "sm:w-36",
            options: [
                { value: "5", label: "5 filas" },
                { value: "10", label: "10 filas" },
                { value: "20", label: "20 filas" },
            ],
        },
    ];

    const { can } = useAuth();
    const [isImporting, setIsImporting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [isPromoverOpen, setIsPromoverOpen] = useState(false);
    const [isPromoting, setIsPromoting] = useState(false);
    const [busquedaPromocion, setBusquedaPromocion] = useState("");
    const [cadetesSeleccionados, setCadetesSeleccionados] = useState<number[]>(
        () => cadetesActivos.map((c) => c.id),
    );

    const abrirModalPromocion = () => {
        setCadetesSeleccionados(cadetesActivos.map((c) => c.id));
        setBusquedaPromocion("");
        setIsPromoverOpen(true);
    };

    const toggleCadetePromocion = (id: number) => {
        setCadetesSeleccionados((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id],
        );
    };

    const confirmarPromocion = () => {
        if (cadetesSeleccionados.length === 0) return;
        setIsPromoting(true);
        router.post(
            "/cadetes/promover",
            { cadete_ids: cadetesSeleccionados },
            {
                preserveScroll: true,
                onSuccess: () => setIsPromoverOpen(false),
                onFinish: () => setIsPromoting(false),
            },
        );
    };

    const cadetesActivosFiltrados = cadetesActivos.filter((c) => {
        const termino = busquedaPromocion.trim().toLowerCase();
        if (!termino) return true;
        return `${c.apellido} ${c.nombre} ${c.dni}`
            .toLowerCase()
            .includes(termino);
    });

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

    const handleHabilitar = (id: number | string) => {
        router.patch(`/cadetes/${id}/restore`, {}, { preserveScroll: true });
    };

    const handleExportExcel = () => {
        const params = new URLSearchParams({
            dni: filtros.dni || "",
            apellido: filtros.apellido || "",
            nombre: filtros.nombre || "",
            anio: filtros.anio || "",
            situacionEconomica: filtros.situacionEconomica || "",
            soloInactivos: String(filtros.soloInactivos ?? false),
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

                    <div className="flex items-center gap-2">
                        {can("crear cadetes") && (
                            <>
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
                            </>
                        )}

                        {can("descargar reportes") && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleExportExcel}
                                className="shadow-sm cursor-pointer"
                            >
                                <FileSpreadsheet className="w-4 h-4 mr-2" />
                                Exportar
                            </Button>
                        )}

                        {can("editar cadetes") && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={abrirModalPromocion}
                                className="shadow-sm cursor-pointer"
                            >
                                <GraduationCap className="w-4 h-4 mr-2" />
                                Promover año
                            </Button>
                        )}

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
                </div>

                <PanelFiltros
                    values={formFiltros}
                    onChange={setFiltro}
                    onSubmit={aplicarFiltros}
                    onLimpiar={limpiarFiltros}
                    textos={filtrosTexto}
                    selects={filtrosSelect}
                    extra={
                        <div className="w-full sm:w-auto space-y-1.5">
                            <Label
                                htmlFor="filtro-solo-inactivos"
                                className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider"
                            >
                                Bajas
                            </Label>
                            <div className="flex items-center justify-between gap-3 h-9 px-3 bg-background dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md">
                                <span className="text-sm text-slate-700 dark:text-slate-300 select-none">
                                    Solo dados de baja
                                </span>
                                <Switch
                                    id="filtro-solo-inactivos"
                                    checked={Boolean(formFiltros.soloInactivos)}
                                    onCheckedChange={(checked) => {
                                        setFiltro("soloInactivos", checked);
                                        router.get("/cadetes", {
                                            ...formFiltros,
                                            anio:
                                                formFiltros.anio === "all"
                                                    ? ""
                                                    : formFiltros.anio,
                                            estadoId:
                                                formFiltros.estadoId === "all"
                                                    ? ""
                                                    : formFiltros.estadoId,
                                            situacionEconomica:
                                                formFiltros.situacionEconomica ===
                                                "all"
                                                    ? ""
                                                    : formFiltros.situacionEconomica,
                                            soloInactivos: checked,
                                        });
                                    }}
                                />
                            </div>
                        </div>
                    }
                />

                {/* Tabla Reutilizable de Cadetes */}
                <DataTable
                    data={cadetes.data}
                    columns={COLUMNAS}
                    entidad="cadetes"
                    orden={orden}
                    direccion={direccion}
                    ordenarPor={ordenarPor}
                    onDesabilitar={(id) => abrirModalEliminar(id, "soft")}
                    onEliminar={(id) => abrirModalEliminar(id, "force")}
                    onHabilitar={handleHabilitar}
                    emptyMessage="No hay cadetes registrados en este momento."
                />
                <TablaPaginacion paginacion={cadetes} entityLabel="cadetes" />

                {/* MODAL DE ELIMINACIÓN */}
                <ConfirmarEliminacionModal
                    open={isModalOpen}
                    onOpenChange={setIsModalOpen}
                    onConfirm={() => confirmarEliminacion()}
                    isDeleting={isDeleting}
                    entityName="cadete"
                />

                {/* MODAL DE PROMOCIÓN DE AÑO LECTIVO */}
                <AlertDialog
                    open={isPromoverOpen}
                    onOpenChange={setIsPromoverOpen}
                >
                    <AlertDialogContent className="max-w-lg">
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                Promover año lectivo
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                Los cadetes de 1° y 2° año seleccionados pasarán
                                al año siguiente, y los de 3° año pasarán a
                                estado Graduado. Desmarca a quienes no pasaron
                                de año. (Las cuotas del año actual deben estar
                                previamente cargadas para asignarse
                                automáticamente).
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <div className="space-y-3 my-2">
                            <div className="relative">
                                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    type="text"
                                    placeholder="Buscar por apellido, nombre o DNI..."
                                    value={busquedaPromocion}
                                    onChange={(e) =>
                                        setBusquedaPromocion(e.target.value)
                                    }
                                    className="pl-9"
                                />
                            </div>

                            <div className="max-h-64 overflow-y-auto rounded-md border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                                {cadetesActivosFiltrados.length === 0 ? (
                                    <p className="p-4 text-sm text-center text-muted-foreground">
                                        No hay cadetes activos para promover.
                                    </p>
                                ) : (
                                    cadetesActivosFiltrados.map((cadete) => {
                                        const checked =
                                            cadetesSeleccionados.includes(
                                                cadete.id,
                                            );
                                        return (
                                            <label
                                                key={cadete.id}
                                                className="flex items-center justify-between px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={checked}
                                                        onChange={() =>
                                                            toggleCadetePromocion(
                                                                cadete.id,
                                                            )
                                                        }
                                                        className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                                                    />
                                                    <span className="font-medium">
                                                        {cadete.apellido},{" "}
                                                        {cadete.nombre}
                                                    </span>
                                                </div>
                                                <span className="text-xs text-muted-foreground">
                                                    {cadete.anio}° →{" "}
                                                    {cadete.anio === 3
                                                        ? "Graduado"
                                                        : `${cadete.anio + 1}°`}
                                                </span>
                                            </label>
                                        );
                                    })
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Seleccionados: {cadetesSeleccionados.length} de{" "}
                                {cadetesActivos.length}
                            </p>
                        </div>

                        <AlertDialogFooter>
                            <AlertDialogCancel disabled={isPromoting}>
                                Cancelar
                            </AlertDialogCancel>
                            <AlertDialogAction
                                onClick={(e) => {
                                    e.preventDefault();
                                    confirmarPromocion();
                                }}
                                disabled={
                                    isPromoting ||
                                    cadetesSeleccionados.length === 0
                                }
                                className="bg-indigo-600 hover:bg-indigo-700 text-white"
                            >
                                {isPromoting
                                    ? "Promoviendo..."
                                    : "Confirmar promoción"}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </div>
    );
}
