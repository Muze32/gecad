import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import CuotasCadeteTable from "@/components/CuotasCadeteTable";
import type { Cuota, Estado } from "@/types";
import { Button } from "./ui/button";

interface ItemCuota {
    id: number;
    cuota_id?: number;
    estado_id?: number;
    monto?: number;
    cuota: Cuota;
    estado: Estado;
    fecha_pago?: string | null;
}

interface CuotasCadeteSectionProps {
    anioCursado: string;
    onAnioChange: (anio: string) => void;
    maxAnio: number;
    cuotas: ItemCuota[];
    editable?: boolean;
    estadosCuota?: Estado[];
    valoresEstado?: Record<number, number>;
    onCambiarEstadoCuota?: (cuotaId: number, estadoId: number) => void;
    onMarcarAnioPagado?: () => void;
    renderAcciones?: (registro: ItemCuota) => ReactNode;
}

export function CuotasCadeteSection({
    anioCursado,
    onAnioChange,
    maxAnio,
    cuotas,
    editable = false,
    estadosCuota = [],
    valoresEstado = {},
    onCambiarEstadoCuota,
    onMarcarAnioPagado,
    renderAcciones,
}: CuotasCadeteSectionProps) {
    const selectId = "filtro-anio-cursado";

    return (
        <section className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">
                        Cuotas del cadete
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Visualice las cuotas del {anioCursado}° año del cadete.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 w-full sm:w-auto">
                    <div className="w-full sm:w-44 space-y-1.5">
                        <Label
                            htmlFor={selectId}
                            className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                        >
                            Año de cursado
                        </Label>
                        <Select
                            value={anioCursado}
                            onValueChange={onAnioChange}
                        >
                            <SelectTrigger
                                id={selectId}
                                className="h-10 w-full"
                            >
                                <SelectValue placeholder="Seleccionar año" />
                            </SelectTrigger>
                            <SelectContent>
                                {Array.from({ length: maxAnio }, (_, index) => {
                                    const anio = String(index + 1);
                                    return (
                                        <SelectItem key={anio} value={anio}>
                                            {anio}° año
                                        </SelectItem>
                                    );
                                })}
                            </SelectContent>
                        </Select>
                    </div>
                    {onMarcarAnioPagado && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="w-full sm:w-auto h-10 shrink-0"
                            onClick={onMarcarAnioPagado}
                        >
                            Marcar {anioCursado}° año como pagado
                        </Button>
                    )}{" "}
                </div>
            </div>

            <CuotasCadeteTable
                cuotas={cuotas}
                editable={editable}
                estadosCuota={estadosCuota}
                valoresEstado={valoresEstado}
                onCambiarEstadoCuota={onCambiarEstadoCuota}
                renderAcciones={renderAcciones}
            />
        </section>
    );
}
