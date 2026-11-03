import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Pencil, Eye } from "lucide-react";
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

interface Estado {
    nombre: string;
}

interface Cuota {
    id: number;
    mes: number;
    monto: number;
}

interface CuotaCadete {
    id: number;
    cuota_id: number;
    cuota: Cuota;
    estado_id: number;
    estado: Estado;
}

interface Props {
    cuotasCadete: CuotaCadete[];
}

export default function ViewCuotasTable({ cuotasCadete }: Props) {
    const months = [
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

    const cols = ["ID Cuota", "Mes", "Monto", "Estado"];

    const estilosEstado = {
        Pagada: {
            variant: "outline",
            badge: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-50",
            punto: "bg-emerald-500",
        },
        Pendiente: {
            variant: "outline",
            badge: "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-50",
            punto: "bg-yellow-500",
        },
        Vencida: {
            variant: "destructive",
            badge: "bg-red-50 text-red-700 border-red-200 hover:bg-red-50",
            punto: "bg-red-500",
        },
    } as const;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
                <FlashMessage />

                <Table>
                    <TableHeader className="bg-gray-50">
                        <TableRow className="hover:bg-transparent">
                            {cols.map((col) => (
                                <TableHead
                                    key={col}
                                    className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider select-none"
                                >
                                    <div className="flex items-center gap-1.5 justify-center">
                                        <span>{col}</span>
                                    </div>
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {cuotasCadete.length === 0 ? (
                            <TableRow className="hover:bg-transparent">
                                <TableCell
                                    colSpan={5}
                                    className="h-24 text-center text-sm text-muted-foreground"
                                >
                                    No hay cuotas registradas en este momento.
                                </TableCell>
                            </TableRow>
                        ) : (
                            cuotasCadete.map((registro) => {
                                const estilo =
                                    estilosEstado[
                                        registro.estado
                                            .nombre as keyof typeof estilosEstado
                                    ];

                                return (
                                    <TableRow
                                        key={registro.id}
                                        className="transition-colors hover:bg-transparent"
                                    >
                                        {/* ID */}
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 text-center">
                                            {registro.cuota.id}
                                        </TableCell>

                                        {/* Mes */}
                                        <TableCell className="px-6 py-4 font-medium text-slate-600 text-center">
                                            {months[registro.cuota.mes - 1]}
                                        </TableCell>

                                        {/* Monto */}
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 text-center">
                                            {registro.cuota.monto}
                                        </TableCell>

                                        {/* Estado */}
                                        <TableCell className="px-6 py-4 text-center">
                                            <Badge
                                                variant={estilo.variant}
                                                className={`gap-1.5 font-medium shadow-none ${estilo.badge}`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${estilo.punto}`}
                                                />
                                                {registro.estado.nombre}
                                            </Badge>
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
