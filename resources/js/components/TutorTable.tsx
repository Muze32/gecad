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

import FlashMessage from "@/components/FlashMessage";
import CadeteHead from "@/components/CadeteHead";

interface Tutor {
    id: number;
    apellido: string;
    nombre: string;
    dni: string;
    telefono: string;
    email: string;
    deleted_at?: string;
}

interface Props {
    tutores: Tutor[];
    orden: string;
    direccion: string;
    ordenarPor: (campo: string) => void;
    handleEliminar: (id: number) => void;
    handleHabilitar: (id: number) => void;
}

export default function TutorTable({
    tutores,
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
        { campo: "telefono", texto: "telefono" },
        { campo: "email", texto: "correo" },
    ];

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
                        {tutores.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="h-24 text-center text-sm text-muted-foreground"
                                >
                                    No hay tutores registrados en este momento.
                                </TableCell>
                            </TableRow>
                        ) : (
                            tutores.map((tutor) => {
                                return (
                                    <TableRow
                                        key={tutor.id}
                                        className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
                                    >
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {tutor.dni}
                                        </TableCell>

                                        <TableCell className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                                            {tutor.apellido}, {tutor.nombre}
                                        </TableCell>

                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {tutor.telefono}
                                        </TableCell>

                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {tutor.email}
                                        </TableCell>

                                        {/* CELDAS DE ACCIONES COMPACTAS Y PEGADAS A LA DERECHA */}
                                        <TableCell className="px-6 py-4 text-right whitespace-nowrap w-[1%]">
                                            <div className="flex items-center justify-end gap-3">
                                                {can("ver tutores") && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 px-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                                                    >
                                                        <Link
                                                            href={`/tutores/${tutor.id}`}
                                                        >
                                                            <Eye className="w-4 h-4 mr-1.5" />
                                                            Ver
                                                        </Link>
                                                    </Button>
                                                )}

                                                {can("editar tutores") && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 px-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                                                    >
                                                        <Link
                                                            href={`/tutores/${tutor.id}/edit`}
                                                        >
                                                            <Pencil className="w-4 h-4 mr-1.5" />
                                                            Editar
                                                        </Link>
                                                    </Button>
                                                )}

                                                {can("eliminar tutores") &&
                                                    (tutor.deleted_at ? (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() =>
                                                                handleHabilitar(
                                                                    tutor.id,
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
                                                                    tutor.id,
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