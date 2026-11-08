import { Head, Link } from "@inertiajs/react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, FileText } from "lucide-react";

interface Cuota {
    id: number;
    monto: number;
    mes: number;
    anio: number;
    anio_cursado: number;
    fecha_vencimiento: string;
}

interface Props {
    cuota: Cuota;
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


export default function Show({
    cuota
}: Props) {
    return (
        <>
            <Head title="Visualizar cuota" />

            <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
                <div className="flex-1 space-y-10 max-w-5xl mx-auto">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            asChild
                            className="border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                        >
                            <Link href="/cuotas">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Ver Cuota
                            </h2>
                            <p className="text-muted-foreground">
                                Visualize la informacion detallada del cuota.
                            </p>
                        </div>
                    </div>

                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                <User className="h-5 w-5 text-muted-foreground" />
                                Datos de la cuota
                            </CardTitle>
                            <CardDescription>
                                Visualize la ficha completa de la cuota
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Monto y fecha_vencimiento*/}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Monto:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cuota.monto}
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Fecha de vencimiento:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cuota.fecha_vencimiento}
                                    </p>
                                </div>
                            </div>

                            {/* mes, anio_cursado y anio*/}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Mes:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {MESES[cuota.mes - 1]}
                                    </p>
                                </div>
                                
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Anio de cursado:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cuota.anio_cursado}° año
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Año:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cuota.anio}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}