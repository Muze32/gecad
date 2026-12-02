import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, FileText } from "lucide-react";
import CuotasCadeteTable from "@/components/CuotasCadeteTable";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

interface Cuota {
    id: number;
    mes: number;
    monto: number;
}

interface Estado {
    nombre: string;
}

interface Tutor {
    id: number;
    apellido: string;
    nombre: string;
}

interface CuotaCadete {
    id: number;
    estado_id: number;
    estado: Estado;
    cuota_id: number;
    cuota: Cuota;
    monto: number;
}

interface Cadete {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    email: string;
    anio: number;
    telefono: string;
    direccion_cursado: string;
    direccion_real: string;
    estado: Estado;
    tutor: Tutor;
    cuotas_cadete: CuotaCadete[];
}

interface Props {
    cadete: Cadete;
    anio_cursado: number;
    cuotasCadeteAgrupadas: Record<string, CuotaCadete[]>;
}

export default function Show({
    cadete,
    anio_cursado,
    cuotasCadeteAgrupadas,
}: Props) {
    const [anioCursado, setAnioCursado] = useState<string>(
        anio_cursado ? String(anio_cursado) : String(cadete.anio),
    );
    const cuotasCadete = cuotasCadeteAgrupadas[anioCursado] ?? [];
    const { can } = useAuth();

    return (
        <>
            <Head title="Visualizar cadete" />

            <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
                <div className="flex-1 space-y-10 max-w-5xl mx-auto">
                    <div className="flex items-center gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => window.history.back()}
                            className="border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Ver Cadete
                            </h2>
                            <p className="text-muted-foreground">
                                Visualize la informacion detallada del cadete.
                            </p>
                        </div>

                        {can("descargar reportes") && (
                            <div className="flex grow justify-end">
                                <Button
                                    type="submit"
                                    className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white shadow"
                                    asChild
                                >
                                    <a
                                        href={`/cadetes/${cadete.id}/ficha`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <FileText className="w-4 h-4 mr-2" />
                                        Exportar a PDF
                                    </a>
                                </Button>
                            </div>
                        )}
                    </div>
                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                <User className="h-5 w-5 text-muted-foreground" />
                                Datos del cadete
                            </CardTitle>
                            <CardDescription>
                                Visualize la ficha completa del cadete
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* DNI */}
                            <div className="space-y-1.5">
                                <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                    DNI:
                                </h2>
                                <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                    {cadete.dni}
                                </p>
                            </div>

                            {/* Apellido y nombre */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Apellido:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.apellido}
                                    </p>
                                </div>
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Nombre:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.nombre}
                                    </p>
                                </div>
                            </div>

                            {/* Correo y teléfono */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Correo:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.email}
                                    </p>
                                </div>
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Teléfono:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.telefono}
                                    </p>
                                </div>
                            </div>

                            {/* Direcciones */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Dirección durante el cursado:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.direccion_cursado}
                                    </p>
                                </div>
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Dirección real:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.direccion_real}
                                    </p>
                                </div>
                            </div>

                            {/* Año, tutor y estado */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Año:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.anio}
                                    </p>
                                </div>
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Tutor del cadete:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.tutor ? (
                                            <Link
                                                href={`/tutores/${cadete.tutor.id}`}
                                                className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                                            >
                                                {cadete.tutor.apellido}{" "}
                                                {cadete.tutor.nombre}
                                            </Link>
                                        ) : (
                                            "Sin tutor asignado"
                                        )}
                                    </p>
                                </div>
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Estado del cadete:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.estado.nombre}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Cuotas del cadete
                            </h2>
                            <p className="text-muted-foreground">
                                Visualize las cuotas del {anioCursado}°er año
                                del cadete.
                            </p>
                        </div>

                        <div className="w-full md:w-40">
                            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-slate-700 dark:text-slate-300">
                                Filtrar por año de cursado
                            </label>
                            <Select
                                value={String(anioCursado)}
                                onValueChange={setAnioCursado}
                            >
                                <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                    <SelectValue placeholder="Seleccionar año" />
                                </SelectTrigger>
                                <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                    {Array.from(
                                        { length: cadete.anio },
                                        (_, index) => {
                                            const anio = index + 1;
                                            return (
                                                <SelectItem
                                                    key={anio}
                                                    value={String(anio)}
                                                >
                                                    {anio}º año
                                                </SelectItem>
                                            );
                                        },
                                    )}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <CuotasCadeteTable cuotas={cuotasCadete} />{" "}
                </div>
            </div>
        </>
    );
}
