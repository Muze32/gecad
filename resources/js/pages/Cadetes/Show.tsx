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

interface Cuota {
    id: number;
    anio_cursado:number;
    fecha_vencimiento: string;
}

interface Tutor {
    apellido: string;
    nombre: string;
}

interface Estado {
    nombre: string;
}

interface CuotaCadete {
    id: number;
    estado: Estado;
    cuota: Cuota;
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
}

export default function Show({ cadete }: Props) {
    const capitalizeFirstLetter = (val: string): string => {
        return val.charAt(0).toUpperCase() + val.slice(1);
    };

    const formatearFecha = (fechaString: string): string => {
        const fecha = new Date(fechaString);

        const monthString = new Intl.DateTimeFormat("es-AR", {
            month: "long",
        }).format(fecha);

        return capitalizeFirstLetter(monthString);
    };

    return (
        <>
            <Head title="Visualizar cadete" />

            <div className="flex-1 space-y-6 p-8 pt-6 max-w-2xl mx-auto">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/cadetes">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Ver Cadete
                        </h2>
                        <p className="text-muted-foreground">
                            Ver datos del cadete.
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5 text-muted-foreground" />
                            Datos del cadete
                        </CardTitle>
                        <CardDescription>
                            Visualize la ficha completa del cadete
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1.5">
                            <h2>DNI: </h2>
                            <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                {cadete.dni}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <h2>Apellido: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.apellido}
                                </p>
                            </div>
                            <div className="space-y-1.5">
                                <h2>Nombre: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.nombre}
                                </p>
                            </div>
                        </div>

                        {/*Correo y telefono */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <h2>Correo: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.email}
                                </p>
                            </div>
                            <div className="space-y-1.5">
                                <h2>Telefono: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.telefono}
                                </p>
                            </div>
                        </div>

                        {/*Direcciones */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <h2>Direccion durante el cursado: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.direccion_cursado}
                                </p>
                            </div>
                            <div className="space-y-1.5">
                                <h2>Direccion real: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.direccion_real}
                                </p>
                            </div>
                        </div>

                        {/*Estado año y tutor */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-1.5">
                                <h2>Estado del cadete: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.estado.nombre}
                                </p>
                            </div>
                            <div className="space-y-1.5">
                                <h2>Año: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.anio}
                                </p>
                            </div>
                            <div className="space-y-1.5">
                                <h2>Tutor del cadete: </h2>
                                <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    {cadete.tutor.apellido}{" "}
                                    {cadete.tutor.nombre}
                                </p>
                            </div>
                        </div>

                        {/*Cuotas del cadete */}
                        {cadete.cuotas_cadete && (
                            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
                                {cadete.cuotas_cadete.map((registro) => (
                                    <span key={registro.id}>
                                        <h2>{formatearFecha(registro.cuota.fecha_vencimiento)} - {registro.cuota.anio_cursado}°er año</h2>
                                        <p>{registro.estado.nombre}</p>
                                    </span>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
