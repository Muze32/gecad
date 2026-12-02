import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";

interface Causer {
    id: number;
    name: string;
    email: string;
}

interface Activity {
    id: number;
    log_name: string;
    description: string;
    subject_type: string | null;
    subject_id: number | null;
    event: string | null;
    causer: Causer | null;
    properties: {
        attributes?: Record<string, unknown>;
        old?: Record<string, unknown>;
    };
    created_at: string;
}

interface PaginatedActivities {
    data: Activity[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
}

interface Props {
    actividades: PaginatedActivities;
    titulo?: string;
    subtitulo?: string;
    rutaBase?: string;
    modelos?: string[];
    filtros: {
        evento: string;
        modelo: string;
        porPagina: string;
    };
}

const EVENTO_LABELS: Record<string, { label: string; className: string }> = {
    created: {
        label: "Creación",
        className:
            "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    },
    updated: {
        label: "Actualización",
        className:
            "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    },
    deleted: {
        label: "Eliminación",
        className:
            "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
    },
};

function getModelName(subjectType: string | null): string {
    if (!subjectType) return "Sistema";
    const parts = subjectType.split("\\");
    return parts[parts.length - 1] ?? subjectType;
}

function formatValue(key: string, value: unknown): string {
    if (key === "desactivado") {
        return value === true || value === 1 ? "Inactivo" : "Activo";
    }
    return String(value);
}

function formatChanges(properties: Activity["properties"]): string {
    const attrs = properties?.attributes;
    if (!attrs || Object.keys(attrs).length === 0) return "—";

    return Object.entries(attrs)
        .map(([key, value]) => {
            const label = key === "desactivado" ? "estado" : key;
            const oldVal = properties?.old?.[key];
            if (oldVal !== undefined && oldVal !== value) {
                return `${label}: ${formatValue(key, oldVal)} → ${formatValue(key, value)}`;
            }
            return `${label}: ${formatValue(key, value)}`;
        })
        .join(", ");
}

export default function Index({
    actividades,
    titulo = "Auditoría del Sistema",
    subtitulo = "Registro de cambios sobre cadetes, tutores y cuotas.",
    rutaBase = "/auditoria",
    modelos = ["Cadete", "Tutor", "Cuota", "CuotaCadete"],
    filtros,
}: Props) {
    const [evento, setEvento] = useState(filtros.evento ?? "all");
    const [modelo, setModelo] = useState(filtros.modelo ?? "all");

    const aplicar = (nuevoEvento: string, nuevoModelo: string) => {
        router.get(rutaBase, {
            evento: nuevoEvento === "all" ? "" : nuevoEvento,
            modelo: nuevoModelo === "all" ? "" : nuevoModelo,
            porPagina: filtros.porPagina,
        });
    };

    const limpiar = () => {
        setEvento("all");
        setModelo("all");
        router.get(rutaBase);
    };

    return (
        <>
            <Head title={titulo} />

            <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
                <div className="max-w-7xl mx-auto space-y-6">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            {titulo}
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            {subtitulo}
                        </p>
                    </div>

                    {/* Filtros */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-4">
                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Filtros
                            </span>
                            <button
                                type="button"
                                onClick={limpiar}
                                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                            >
                                <RefreshCw className="w-3 h-3" />
                                Limpiar filtros
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="space-y-1.5">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                                    Acción
                                </Label>
                                <Select
                                    value={evento}
                                    onValueChange={(val) => {
                                        setEvento(val);
                                        aplicar(val, modelo);
                                    }}
                                >
                                    <SelectTrigger className="h-9">
                                        <SelectValue placeholder="Todas" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Todas</SelectItem>
                                        <SelectItem value="created">
                                            Creación
                                        </SelectItem>
                                        <SelectItem value="updated">
                                            Actualización
                                        </SelectItem>
                                        <SelectItem value="deleted">
                                            Eliminación
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                                    Entidad
                                </Label>
                                <Select
                                    value={modelo}
                                    onValueChange={(val) => {
                                        setModelo(val);
                                        aplicar(evento, val);
                                    }}
                                >
                                    <SelectTrigger className="h-9">
                                        <SelectValue placeholder="Todas" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Todas</SelectItem>
                                        {modelos.map((m) => (
                                            <SelectItem key={m} value={m}>
                                                {m}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>

                    {/* Tabla */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Fecha</TableHead>
                                    <TableHead>Usuario</TableHead>
                                    <TableHead>Acción</TableHead>
                                    <TableHead>Entidad</TableHead>
                                    <TableHead>Detalle de cambios</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {actividades.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="text-center py-8 text-muted-foreground"
                                        >
                                            No hay registros de auditoría.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    actividades.data.map((act) => {
                                        const desactivado =
                                            act.properties?.attributes
                                                ?.desactivado;
                                        const badge =
                                            desactivado === true 
                                                ? {
                                                      label: "Desactivación",
                                                      className:
                                                          EVENTO_LABELS.deleted
                                                              .className,
                                                  }
                                                : desactivado === false 
                                                  ? {
                                                        label: "Reactivación",
                                                        className:
                                                            EVENTO_LABELS
                                                                .created
                                                                .className,
                                                    }
                                                  : act.event
                                                    ? EVENTO_LABELS[act.event]
                                                    : undefined;

                                        return (
                                            <TableRow key={act.id}>
                                                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                                                    {new Date(
                                                        act.created_at,
                                                    ).toLocaleString("es-AR")}
                                                </TableCell>
                                                <TableCell className="text-sm font-medium">
                                                    {act.causer?.name ??
                                                        "Sistema"}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="secondary"
                                                        className={
                                                            badge?.className ??
                                                            ""
                                                        }
                                                    >
                                                        {badge?.label ??
                                                            act.description}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-sm">
                                                    {getModelName(
                                                        act.subject_type,
                                                    )}
                                                    {act.subject_id
                                                        ? ` #${act.subject_id}`
                                                        : ""}
                                                </TableCell>
                                                <TableCell className="text-xs text-muted-foreground max-w-md truncate">
                                                    {formatChanges(
                                                        act.properties,
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>

                        {/* Paginación */}
                        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Mostrando {actividades.from ?? 0} a{" "}
                                {actividades.to ?? 0} de {actividades.total}{" "}
                                registros
                            </p>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={!actividades.prev_page_url}
                                    onClick={() =>
                                        actividades.prev_page_url &&
                                        router.get(actividades.prev_page_url)
                                    }
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </Button>
                                <span className="text-sm">
                                    Página {actividades.current_page} de{" "}
                                    {actividades.last_page}
                                </span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={!actividades.next_page_url}
                                    onClick={() =>
                                        actividades.next_page_url &&
                                        router.get(actividades.next_page_url)
                                    }
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
