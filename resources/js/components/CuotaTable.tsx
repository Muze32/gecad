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

import FlashMessage from "@/components/FlashMessage";
import CadeteHead from "@/components/CadeteHead";

interface Cuota {
    id: number;
    monto: number;
    mes: number;
    anio: number;
    anio_cursado: number;
    fecha_vencimiento: string;
}

interface Props {
    cuotas: Cuota[];
    orden: string;
    direccion: string;
    ordenarPor: (campo: string) => void;
    handleEliminar: (id: number) => void;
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

const COLS = [
    { campo: "mes", texto: "mes" },
    { campo: "anio_cursado", texto: "año cursado" },
    { campo: "anio", texto: "año" },
    { campo: "monto", texto: "monto" },
];

export default function CuotaTable({
    cuotas,
    orden,
    direccion,
    ordenarPor,
    handleEliminar,
}: Props) {
    const { can } = useAuth();

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
                <FlashMessage />

                <Table className="w-full">
                    <TableHeader className="bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
                        <TableRow className="hover:bg-transparent">
                            {COLS.map((col) => (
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
                        {cuotas.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="h-24 text-center text-sm text-muted-foreground"
                                >
                                    No hay cuotas registrados en este momento.
                                </TableCell>
                            </TableRow>
                        ) : (
                            cuotas.map((cuota) => {
                                return (
                                    <TableRow
                                        key={cuota.id}
                                        className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
                                    >
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {MESES[cuota.mes - 1]}
                                        </TableCell>

                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {cuota.anio_cursado}° año
                                        </TableCell>

                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {cuota.anio}
                                        </TableCell>

                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {cuota.monto}
                                        </TableCell>

                                        {/* CELDAS DE ACCIONES COMPACTAS Y PEGADAS A LA DERECHA */}
                                        <TableCell className="px-6 py-4 text-right whitespace-nowrap w-[1%]">
                                            <div className="flex items-center justify-end gap-3">
                                                {can("ver cuotas") && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 px-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                                                    >
                                                        <Link
                                                            href={`/cuotas/${cuota.id}`}
                                                        >
                                                            <Eye className="w-4 h-4 mr-1.5" />
                                                            Ver
                                                        </Link>
                                                    </Button>
                                                )}

                                                {can("editar cuotas") && (
                                                    <Button
                                                        asChild
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 px-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                                                    >
                                                        <Link
                                                            href={`/cuotas/${cuota.id}/edit`}
                                                        >
                                                            <Pencil className="w-4 h-4 mr-1.5" />
                                                            Editar
                                                        </Link>
                                                    </Button>
                                                )}

                                                {can("eliminar cuotas") && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleEliminar(
                                                                cuota.id,
                                                            )
                                                        }
                                                        className="h-8 px-2 cursor-pointer text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/50"
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-1.5" />
                                                        Eliminar
                                                    </Button>
                                                )}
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
