import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Eye } from "lucide-react";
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
}

interface Props {
    cadetes: Cadete[];
    orden: string;
    direccion: string;
    ordenarPor: (campo: string) => void;
    handleEliminar: (id: number) => void;
}

export default function CadeteTable({
    cadetes,
    orden,
    direccion,
    ordenarPor,
    handleEliminar,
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
            variant: "outline",
            badge: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-50",
            punto: "bg-emerald-500",
        },
        Moroso: {
            variant: "destructive",
            badge: "bg-red-50 text-red-700 border-red-200 hover:bg-red-50",
            punto: "bg-red-500",
        },
        Inactivo: {
            variant: "outline",
            badge: "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-50",
            punto: "bg-yellow-500",
        },
    } as const;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
                <FlashMessage />

                <Table>
                    <TableHeader className="bg-gray-50">
                        <TableRow>
                            {cols.map((col) => (
                                <CadeteHead
                                    key={col.campo}
                                    campo={col.campo}
                                    orden={orden}
                                    direccion={direccion}
                                    ordenarPor={ordenarPor}
                                    texto={col.texto}
                                ></CadeteHead>
                            ))}

                            <TableHead className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none">
                                <div className="flex justify-center items-center gap-1.5">
                                    <span>Acciones</span>
                                </div>
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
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
                                    ];

                                return (
                                    <TableRow
                                        key={cadete.id}
                                        className="transition-colors"
                                    >
                                        {/* DNI */}
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 hover:text-slate-900">
                                            {cadete.dni}
                                        </TableCell>

                                        {/* Nombre */}
                                        <TableCell className="px-6 py-4 font-medium text-slate-600 hover:text-slate-900">
                                            {cadete.apellido}, {cadete.nombre}
                                        </TableCell>

                                        {/* Año */}
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 hover:text-slate-900 text-center align-middle">
                                            {cadete.anio}
                                        </TableCell>

                                        {/* Estado */}
                                        <TableCell className="px-6 py-4">
                                            <Badge
                                                variant={estilo.variant}
                                                className={`gap-1.5 font-medium shadow-none ${estilo.badge}`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${
                                                        estilo.punto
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
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
