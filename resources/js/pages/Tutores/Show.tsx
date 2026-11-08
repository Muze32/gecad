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

interface Tutor {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    email: string;
    telefono: string;
    direccion: string;
}

interface Props {
    tutor: Tutor;
}

export default function Show({
    tutor
}: Props) {
    return (
        <>
            <Head title="Visualizar tutor" />

            <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
                <div className="flex-1 space-y-10 max-w-5xl mx-auto">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            asChild
                            className="border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                        >
                            <Link href="/tutores">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Ver Tutor
                            </h2>
                            <p className="text-muted-foreground">
                                Visualize la informacion detallada del tutor.
                            </p>
                        </div>

                        <div className="flex grow justify-end">
                            <Button
                                type="submit"
                                className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white shadow"
                                asChild
                            >
                                <a
                                    href={`/tutors/${tutor.id}/ficha`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FileText className="w-4 h-4 mr-2" />
                                    Exportar a PDF
                                </a>
                            </Button>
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
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}