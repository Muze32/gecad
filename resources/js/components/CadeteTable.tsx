import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Eye, RotateCcw } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

import FlashMessage from "@/components/FlashMessage";
import CadeteHead from "@/components/CadeteHead";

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
    desactivado?: boolean;
}

interface Props {
    cadetes: Cadete[];
    orden: string;
    direccion: string;
    ordenarPor: (campo: string) => void;
    handleEliminar: (id: number) => void;
    handleHabilitar: (id: number) => void;
}

export default function CadeteTable({
    cadetes,
    orden,
    direccion,
    ordenarPor,
    handleEliminar,
    handleHabilitar,
}: Props) {
    const { can } = useAuth();
    const cols = [
        { campo: "dni", texto: "dni" },
        { campo: "nombre", texto: "apellido y nombre" },
        { campo: "anio", texto: "año" },
        { campo: "estado_id", texto: "estado" },
    ];

    const estilosEstado = {
        "Al día": {
            badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-900",
            punto: "bg-emerald-500",
        },
        Moroso: {
            badge: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-400 dark:border-red-900",
            punto: "bg-red-500",
        },
        Inactivo: {
            badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-900",
            punto: "bg-amber-500",
        },
    } as const;

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
                <FlashMessage />

                <Table className="w-full">
                    <TableHeader className="bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
                        <TableRow className="hover:bg-transparent">
                            {cols.map((col) => (
                                <CadeteHead
                                    key={col.campo}
                                    campo={col.campo}
                                    orden={orden}
                                    direccion={direccion}
                                    ordenarPor={ordenarPor}
                                    texto={col.texto}
                                />
                            ))}

                            {/* CABECERA CON EL MISMO ALINEAMIENTO Y ANCHO MÍNIMO */}
                            <TableHead className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider select-none text-right whitespace-nowrap w-[1%] text-center">
                                Acciones
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {cadetes.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="h-24 text-center text-sm text-muted-foreground"
                                >
                                    No hay cadetes registrados en este momento.
                                </TableCell>
                            </TableRow>
                        ) : (
                            cadetes.map((cadete) => {
                                const estilo =
                                    estilosEstado[
                                        cadete.estado
                                            .nombre as keyof typeof estilosEstado
                                    ] ?? {
                                        badge: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
                                        punto: "bg-slate-400",
                                    };

                                return (
                                    <TableRow
                                        key={cadete.id}
                                        className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
                                    >
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {cadete.dni}
                                        </TableCell>

                                        <TableCell className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                                            {cadete.apellido}, {cadete.nombre}
                                        </TableCell>

                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                                            {cadete.anio}° Año
                                        </TableCell>

                                        <TableCell className="px-6 py-4">
                                            <Badge
                                                variant="outline"
                                                className={`gap-1.5 font-medium shadow-none ${estilo.badge}`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${estilo.punto}`}
                                                />
                                                {cadete.estado.nombre}
                                            </Badge>
                                        </TableCell>

                                        {/* CELDAS DE ACCIONES COMPACTAS Y PEGADAS A LA DERECHA */}
                                        <TableCell className="px-6 py-4 text-right whitespace-nowrap w-[1%]">
                                            <div className="flex items-center justify-end gap-3">
                                                {can("ver cadetes") && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 px-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                                                    >
                                                        <Link
                                                            href={`/cadetes/${cadete.id}`}
                                                        >
                                                            <Eye className="w-4 h-4 mr-1.5" />
                                                            Ver
                                                        </Link>
                                                    </Button>
                                                )}

                                                {can("editar cadetes") && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 px-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                                                    >
                                                        <Link
                                                            href={`/cadetes/${cadete.id}/edit`}
                                                        >
                                                            <Pencil className="w-4 h-4 mr-1.5" />
                                                            Editar
                                                        </Link>
                                                    </Button>
                                                )}

                                                {can("eliminar cadetes") &&
                                                    (cadete.desactivado ? (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() =>
                                                                handleHabilitar(
                                                                    cadete.id,
                                                                )
                                                            }
                                                            className="h-8 px-2 cursor-pointer text-emerald-600 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                                                        >
                                                            <RotateCcw className="w-4 h-4 mr-1.5" />
                                                            Habilitar
                                                        </Button>
                                                    ) : (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() =>
                                                                handleEliminar(
                                                                    cadete.id,
                                                                )
                                                            }
                                                            className="h-8 px-2 cursor-pointer text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/50"
                                                        >
                                                            <Trash2 className="w-4 h-4 mr-1.5" />
                                                            Eliminar
                                                        </Button>
                                                    ))}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}