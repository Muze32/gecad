import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import FlashMessage from "@/components/FlashMessage";

interface Estado {
    id: number;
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
    fecha_pago: string | null;
}

interface Props {
    cuotasCadete: CuotaCadete[];
    estadoCuotas: Estado[];
    getEstadoCuota: (id: number) => string;
    cambiarCuota: (id: number, estado_id: number) => void;
    handleGenerarCuotas: () => void;
}

/*TODO: Props debe de contener cuotas para mostrar datos default (si se cambia el anio de un cadete
deberian de agregarse dinamicamente botones para cambiar entre las cuotas de cada anio en dicho proceso cuotasCadete es posible
que no tenga las cuotas de x anio) */

export default function EditCuotasTable({
    cuotasCadete,
    estadoCuotas,
    getEstadoCuota,
    cambiarCuota,
    handleGenerarCuotas,
}: Props) {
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

    if (cuotasCadete.length === 0) {
        handleGenerarCuotas();
    }

    const cols = ["ID", "Mes", "Monto", "Estado", "Fecha pago"];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
                <FlashMessage />

                <Table>
                    <TableHeader className="bg-gray-50">
                        <TableRow>
                            {cols.map((col) => (
                                <TableHead
                                    key={col}
                                    className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none"
                                >
                                    <div className="flex items-center gap-1.5">
                                        <span>{col}</span>
                                    </div>
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {/*TODO: Mostrar un mensaje de que el cadete no tiene cuotas asignadas y preguntar si se las quiere
                        generar. En caso de que si, agregar dichas cuotas y recargar la misma pagina, mostrando
                        las nuevas cuotas con informacion generica */}

                        {cuotasCadete.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="h-24 text-center text-sm text-muted-foreground"
                                >
                                    No hay cuotas registradas en este momento.
                                </TableCell>
                            </TableRow>
                        ) : (
                            cuotasCadete.map((registro) => (
                                <TableRow
                                    key={registro.id}
                                    className="transition-colors"
                                >
                                    {/* ID */}
                                    <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 hover:text-slate-900">
                                        {registro.cuota.id}
                                    </TableCell>

                                    {/* Mes */}
                                    <TableCell className="px-6 py-4 font-medium text-slate-600 hover:text-slate-900">
                                        {months[registro.cuota.mes - 1]}
                                    </TableCell>

                                    {/* Monto */}
                                    <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 hover:text-slate-900">
                                        {registro.cuota.monto}
                                    </TableCell>

                                    {/* Estado */}
                                    <TableCell className="px-6 py-4">
                                        <Select
                                            value={getEstadoCuota(
                                                registro.cuota.id,
                                            )}
                                            onValueChange={(value) =>
                                                cambiarCuota(
                                                    registro.cuota.id,
                                                    Number(value),
                                                )
                                            }
                                        >
                                            <SelectTrigger className="w-full bg-gray-50 border-gray-300">
                                                <SelectValue placeholder="Seleccionar año" />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {estadoCuotas.map((estado) => (
                                                    <SelectItem
                                                        key={estado.id}
                                                        value={String(
                                                            estado.id,
                                                        )}
                                                    >
                                                        {estado.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>

                                        <Badge
                                            variant={
                                                registro.estado.nombre
                                                    ? "outline"
                                                    : "destructive"
                                            }
                                            className={`gap-1.5 font-medium shadow-none ${registro.estado.nombre ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-50" : "bg-red-50 text-red-700 border-red-200 hover:bg-red-50"}`}
                                        >
                                            <span
                                                className={`w-1.5 h-1.5 rounded-full ${
                                                    registro.estado.nombre
                                                        ? "bg-emerald-500"
                                                        : "bg-red-500"
                                                }`}
                                            />
                                            {registro.estado.nombre}
                                        </Badge>
                                        <Badge asChild></Badge>
                                    </TableCell>

                                    {/* Monto */}
                                    <TableCell className="px-6 py-4 font-mono text-xs text-slate-600 hover:text-slate-900">
                                        {registro.fecha_pago ?? "Pendiente"}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
