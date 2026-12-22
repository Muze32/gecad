import { Head, Link } from "@inertiajs/react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User } from "lucide-react";
import { Tutor } from "@/types";
import ObservacionesCard from "@/components/ObservacionesCard";

interface Props {
    tutor: Tutor;
}

export default function Show({ tutor }: Props) {
    return (
        <>
            <Head title="Visualizar tutor" />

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
                                Ver Tutor
                            </h2>
                            <p className="text-muted-foreground">
                                Visualize la informacion detallada del tutor.
                            </p>
                        </div>
                    </div>

                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                <User className="h-5 w-5 text-muted-foreground" />
                                Datos del tutor
                            </CardTitle>
                            <CardDescription>
                                Visualize la ficha completa del tutor
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* DNI y telefono*/}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        DNI:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {tutor.dni}
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Teléfono:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {tutor.telefono}
                                    </p>
                                </div>
                            </div>

                            {/* Apellido y nombre */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Apellido:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {tutor.apellido}
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Nombre:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {tutor.nombre}
                                    </p>
                                </div>
                            </div>

                            {/* Correo y direccion */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Correo:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {tutor.email}
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Dirección:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {tutor.direccion}
                                    </p>
                                </div>
                            </div>

                            {/* Cadetes asignados */}
                            <div className="space-y-1.5 pt-2">
                                <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                    Cadetes asignados:
                                </h2>
                                {tutor.cadetes && tutor.cadetes.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {tutor.cadetes.map((cadete) => (
                                            <Link
                                                key={cadete.id}
                                                href={`/cadetes/${cadete.id}`}
                                                className="inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline shadow-sm"
                                            >
                                                {cadete.apellido}{" "}
                                                {cadete.nombre}{" "}
                                                <span className="text-xs text-muted-foreground no-underline">
                                                    (DNI {cadete.dni} ·{" "}
                                                    {cadete.anio}° año)
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-muted-foreground shadow-sm">
                                        Sin cadetes asignados
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                    <ObservacionesCard
                        id="edit-cadete-observaciones"
                        value={tutor.observaciones}
                        descripcion="Notas internas, acuerdos de pago o aclaraciones sobre el cadete."
                        placeholder="Ej: Solicitud de prórroga en cuota de marzo, ajuste por IPC pendiente..."
                        readOnly={true}
                    />
                </div>
            </div>
        </>
    );
}
