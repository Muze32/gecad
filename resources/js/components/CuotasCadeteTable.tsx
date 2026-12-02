import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface Estado {
    id?: number;
    nombre: string;
}

interface CuotaBase {
    id: number;
    mes: number;
    monto: number;
}

interface ItemCuota {
    id: number;
    cuota_id?: number;
    monto?: number;
    cuota: CuotaBase;
    estado: Estado;
    fecha_pago?: string | null;
}

interface Props {
    cuotas: ItemCuota[];
    renderAcciones?: (registro: ItemCuota) => React.ReactNode;
    mostrarFechaPago?: boolean;
}

export default function CuotasCadeteTable({
    cuotas,
    renderAcciones,
    mostrarFechaPago = false,
}: Props) {
    const months = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const estilosEstado: Record<string, { badge: string; punto: string }> = {
        Pagada: {
            badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-900",
            punto: "bg-emerald-500",
        },
        Pendiente: {
            badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-900",
            punto: "bg-amber-500",
        },
        Vencida: {
            badge: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-400 dark:border-red-900",
            punto: "bg-red-500",
        },
        "No asignada": {
            badge: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
            punto: "bg-slate-400",
        },
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader className="bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
                        <TableRow className="hover:bg-transparent">
                            <TableHead className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase">ID Cuota</TableHead>
                            <TableHead className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase">Mes</TableHead>
                            <TableHead className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase">Monto</TableHead>
                            <TableHead className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase">Estado</TableHead>
                            {mostrarFechaPago && (
                                <TableHead className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase">Fecha Pago</TableHead>
                            )}
                            {renderAcciones && (
                                <TableHead className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase text-center">Acción / Asignar</TableHead>
                            )}
                        </TableRow>
                    </TableHeader>

                    <TableBody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {cuotas.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center text-sm text-muted-foreground">
                                    No hay cuotas registradas.
                                </TableCell>
                            </TableRow>
                        ) : (
                            cuotas.map((registro) => {
                                const estilo = estilosEstado[registro.estado.nombre] ?? estilosEstado["No asignada"];

                                return (
                                    <TableRow key={registro.id} className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/50">
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
                                            {registro.cuota.id}
                                        </TableCell>
                                        <TableCell className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                                            {months[registro.cuota.mes - 1]}
                                        </TableCell>
                                        <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                                            ${registro.monto}
                                        </TableCell>
                                        <TableCell className="px-6 py-4">
                                            <Badge variant="outline" className={`gap-1.5 font-medium shadow-none ${estilo.badge}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${estilo.punto}`} />
                                                {registro.estado.nombre}
                                            </Badge>
                                        </TableCell>
                                        {mostrarFechaPago && (
                                            <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                                                {registro.fecha_pago ?? "Pendiente"}
                                            </TableCell>
                                        )}
                                        {renderAcciones && (
                                            <TableCell className="px-6 py-4 text-right">
                                                {renderAcciones(registro)}
                                            </TableCell>
                                        )}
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