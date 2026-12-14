import { Link, router } from "@inertiajs/react";
import { useRef, useState, type ChangeEvent } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Download, FileSpreadsheet, Loader2, Plus, Upload } from "lucide-react";
import type { ColumnDef } from "@/types/data-table";
import DataTable from "@/components/DataTable";
import AccionesFila from "@/components/AccionesFila";
import { Badge } from "@/components/ui/badge";
import TablaPaginacion from "@/components/TablaPaginacion";
import ConfirmarEliminacionModal from "@/components/ConfirmarEliminacionModal";
import { useListadoCrud } from "@/hooks/use-listado-crud";
import PanelFiltros from "@/components/PanelFiltros";
import { FiltroSelectConfig, FiltroTextoConfig } from "@/types/filtros";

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

const MAPA_ESTILOS: Record<string, { badge: string; punto: string }> = {
    "al día": {
        badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-900",
        punto: "bg-emerald-500",
    },
    moroso: {
        badge: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-400 dark:border-red-900",
        punto: "bg-red-500",
    },
    inactivo: {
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
        cellClassName:
            "font-mono text-xs text-slate-600 dark:text-slate-400",
        cell: (cadete) => `${cadete.anio}° Año`,
    },
    {
        key: "estado_id",
        header: "Estado",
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
];


export default function Index({ cadetes, estados, filtros }: Props) {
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
            desactivados: Boolean(filtros.desactivados),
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
            label: "Filtrar por estado",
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

                <PanelFiltros
                    values={formFiltros}
                    onChange={setFiltro}
                    onSubmit={aplicarFiltros}
                    onLimpiar={limpiarFiltros}
                    textos={filtrosTexto}
                    selects={filtrosSelect}
                    mostrarDesactivados
                    desactivadosKey="desactivados"
                />

                {/* Tabla Reutilizable de Cadetes */}
                <DataTable
                    data={cadetes.data}
                    columns={COLUMNAS}
                    entidad="cadetes"
                    orden={orden}
                    direccion={direccion}
                    ordenarPor={ordenarPor}
                    onEliminar={abrirModalEliminar}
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
            </div>
        </div>
    );
}
