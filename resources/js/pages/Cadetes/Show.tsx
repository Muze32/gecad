import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, FileText } from "lucide-react";
import ViewCuotasTable from "@/components/ViewCuotasTable";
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
    apellido: string;
    nombre: string;
}

interface CuotaCadete {
    id: number;
    estado_id: number;
    estado: Estado;
    cuota_id: number;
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

    return (
        <>
            <Head title="Visualizar cadete" />

            <div className="flex-1 space-y-10 p-8 pt-6 max-w-5xl mx-auto">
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
                            Visualize la informacion detallada del cadete.
                        </p>
                    </div>

                    <div className="flex grow justify-end">
                        <Button
                            type="submit"
                            className="w-full md:w-auto bg-red-600 hover:bg-red-500 text-white shadow"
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
                        {/*DNI */}
                        <div className="space-y-1.5">
                            <h2>DNI: </h2>
                            <p className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                {cadete.dni}
                            </p>
                        </div>
                        {/*Apellido y nombre */}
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
                    </CardContent>
                </Card>

                <div className="flex justify-between">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Cuotas del cadete
                        </h2>
                        <p className="text-muted-foreground">
                            Visualize las cuotas del {anioCursado}°er año del cadete.
                        </p>
                    </div>

                    {/* Filtro: Selector de cuotas por año de cursado */}
                    <div className="w-full md:w-40">
                        <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                            Filtrar por año de cursado
                        </label>
                            <Select
                                value={String(anioCursado)}
                                onValueChange={setAnioCursado}
                            >
                                <SelectTrigger className="w-full bg-gray-50 border-gray-300">
                                    <SelectValue placeholder="Seleccionar año" />
                                </SelectTrigger>
                                <SelectContent>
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

                {/* Reemplazo estructural de la tabla */}
                {/* Contenedor de la Tabla */}
                <ViewCuotasTable cuotasCadete={cuotasCadete}></ViewCuotasTable>
            </div>
        </>
    );
}
