import {
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    Eye,
    Pencil,
    RotateCcw,
    Trash2,
} from "lucide-react";
import { Link } from "@inertiajs/react";
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import FlashMessage from "@/components/FlashMessage";
import { useAuth } from "@/hooks/use-auth";
import type { ColumnDef } from "@/types/data-table";

interface IdentifiableRow {
    id: number | string;
    deleted_at?: string | null;
}

interface DataTableProps<T extends IdentifiableRow> {
    data: T[];
    columns: ColumnDef<T>[];
    entidad: string;
    baseUrl?: string;
    orden?: string;
    direccion?: string;
    ordenarPor?: (campo: string) => void;
    onDesabilitar?: (id: number | string) => void;
    onEliminar?: (id: number | string) => void;
    onHabilitar?: (id: number | string) => void;
    emptyMessage?: string;
    showFlash?: boolean;
}

export default function DataTable<T extends IdentifiableRow>({
    data,
    columns,
    entidad,
    baseUrl = `/${entidad}`,
    orden,
    direccion,
    ordenarPor,
    onDesabilitar,
    onEliminar,
    onHabilitar,
    emptyMessage = "No hay registros para mostrar.",
    showFlash = true,
}: DataTableProps<T>) {
    const { can } = useAuth();

    const puedeVer = can(`ver ${entidad}`);
    const puedeEditar = can(`editar ${entidad}`);
    const puedeEliminar = can(`eliminar ${entidad}`);

    const tieneAlgunaAccion =
        puedeVer ||
        puedeEditar ||
        (puedeEliminar && Boolean(onEliminar || onHabilitar));

    const totalColumnas = columns.length + (tieneAlgunaAccion ? 1 : 0);

    const renderSortIcon = (campoOrden: string) => {
        if (!ordenarPor) return null;

        if (orden !== campoOrden) {
            return <ArrowUpDown className="w-3.5 h-3.5 opacity-50" />;
        }

        return direccion === "asc" ? (
            <ArrowUp className="w-3.5 h-3.5" />
        ) : (
            <ArrowDown className="w-3.5 h-3.5" />
        );
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
                {showFlash && <FlashMessage />}

                <Table className="w-full">
                    <TableHeader className="bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
                        <TableRow className="hover:bg-transparent">
                            {columns.map((col) => {
                                const campoOrden = col.sortBy ?? col.key;
                                const esOrdenable =
                                    Boolean(ordenarPor) && col.sortable !== false;

                                return (
                                    <TableHead
                                        key={col.key}
                                        onClick={
                                            esOrdenable
                                                ? () => ordenarPor!(campoOrden)
                                                : undefined
                                        }
                                        className={`px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider select-none ${
                                            esOrdenable
                                                ? "cursor-pointer hover:text-slate-900 dark:hover:text-white transition-colors"
                                                : ""
                                        } ${col.headerClassName ?? ""}`}
                                    >
                                        <span className="inline-flex items-center gap-1.5">
                                            {col.header}
                                            {esOrdenable &&
                                                renderSortIcon(campoOrden)}
                                        </span>
                                    </TableHead>
                                );
                            })}

                            {tieneAlgunaAccion && (
                                <TableHead className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider select-none whitespace-nowrap w-[1%] text-center">
                                    Acciones
                                </TableHead>
                            )}
                        </TableRow>
                    </TableHeader>

                    <TableBody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={totalColumnas}
                                    className="h-24 text-center text-sm text-muted-foreground"
                                >
                                    {emptyMessage}
                                </TableCell>
                            </TableRow>
                        ) : (
                            data.map((row) => (
                                <TableRow
                                    key={row.id}
                                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
                                >
                                    {columns.map((col) => (
                                        <TableCell
                                            key={col.key}
                                            className={`px-6 py-4 ${col.cellClassName ?? ""}`}
                                        >
                                            {col.cell(row)}
                                        </TableCell>
                                    ))}

                                    {tieneAlgunaAccion && (
                                        <TableCell className="px-6 py-4 text-right whitespace-nowrap w-[1%]">
                                            <div className="flex items-center justify-end gap-3">
                                                {puedeVer && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 px-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                                                    >
                                                        <Link
                                                            href={`${baseUrl}/${row.id}`}
                                                        >
                                                            <Eye className="w-4 h-4 mr-1.5" />
                                                            Ver
                                                        </Link>
                                                    </Button>
                                                )}
                                                <div className="flex items-center justify-end gap-1">
                                                    {puedeEditar &&
                                                        !row.deleted_at && (
                                                            <Button
                                                                asChild
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-8 px-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                                                            >
                                                                <Link
                                                                    href={`${baseUrl}/${row.id}/edit`}
                                                                >
                                                                    <Pencil className="w-4 h-4 mr-1.5" />
                                                                    Editar
                                                                </Link>
                                                            </Button>
                                                        )}

                                                    {puedeEliminar &&
                                                        (row.deleted_at ? (
                                                            <>
                                                                {onHabilitar && (
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="sm"
                                                                        onClick={() =>
                                                                            onHabilitar(
                                                                                row.id,
                                                                            )
                                                                        }
                                                                        className="h-8 px-2 cursor-pointer text-emerald-600 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                                                                    >
                                                                        <RotateCcw className="w-4 h-4 mr-1.5" />
                                                                        Habilitar
                                                                    </Button>
                                                                )}

                                                                {onEliminar && (
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="sm"
                                                                        onClick={() =>
                                                                            onEliminar(
                                                                                row.id,
                                                                            )
                                                                        }
                                                                        className="h-8 px-2 cursor-pointer text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/50"
                                                                    >
                                                                        <Trash2 className="w-4 h-4 mr-1.5" />
                                                                        Eliminar
                                                                    </Button>
                                                                )}
                                                            </>
                                                        ) : (
                                                            onDesabilitar && (
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() =>
                                                                        onDesabilitar(
                                                                            row.id,
                                                                        )
                                                                    }
                                                                    className="h-8 px-2 cursor-pointer text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/50"
                                                                >
                                                                    <Trash2 className="w-4 h-4 mr-1.5" />
                                                                    Dar de baja
                                                                </Button>
                                                            )
                                                        ))}
                                                </div>
                                            </div>
                                        </TableCell>
                                    )}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
