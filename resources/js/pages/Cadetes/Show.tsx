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
import { CuotaCadete, Cadete } from "@/types";
import ObservacionesCard from "@/components/ObservacionesCard";
import type { CampoTexto } from "@/types/formularios";
import { CamposTexto } from "@/components/CamposTexto";
import { CuotasCadeteSection } from "@/components/CuotasCadeteSection";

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
    const { can } = useAuth();
    const [anioCursado, setAnioCursado] = useState<string>(
        anio_cursado ? String(anio_cursado) : String(cadete.anio),
    );
    const cuotasCadete = cuotasCadeteAgrupadas[anioCursado] ?? [];
    const camposCadete: CampoTexto[] = [
        { key: "dni", label: "DNI", placeholder: "Ej: 38123456" },
        {
            key: "telefono",
            label: "Teléfono",
            type: "tel",
            placeholder: "Ej: 3871234567",
        },
        { key: "apellido", label: "Apellido", placeholder: "Ej: Gomez" },
        { key: "nombre", label: "Nombre", placeholder: "Ej: Juan Manuel" },

        {
            key: "direccion_cursado",
            label: "Dirección durante el cursado",
            placeholder: "Ej: 3871234567",
        },
        {
            key: "direccion_real",
            label: "Dirección real",
            placeholder: "Ej: 3871234567",
        },
        {
            key: "email",
            label: "Correo electrónico",
            type: "email",
            placeholder: "nombre@universidad.edu.ar",
        },
    ];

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
                                    type="button"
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
                            <CamposTexto
                                campos={camposCadete}
                                data={cadete}
                                readOnly
                            />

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
                                        Situación académica:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.estado.nombre}
                                    </p>
                                </div>
                                <div className="space-y-1.5">
                                    <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Situación económica:
                                    </h2>
                                    <p className="w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 shadow-sm">
                                        {cadete.situacion_economica ?? "Al día"}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <ObservacionesCard
                        id="edit-cadete-observaciones"
                        value={cadete.observaciones ?? ""}
                        descripcion="Notas internas, acuerdos de pago o aclaraciones sobre el cadete."
                        placeholder="Ej: Solicitud de prórroga en cuota de marzo, ajuste por IPC pendiente..."
                        readOnly={true}
                    />

                    <CuotasCadeteSection
                        anioCursado={anioCursado}
                        onAnioChange={setAnioCursado}
                        maxAnio={cadete.anio}
                        cuotas={cuotasCadete}
                    />
                </div>
            </div>
        </>
    );
}
