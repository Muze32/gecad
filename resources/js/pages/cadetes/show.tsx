import { Link } from "@inertiajs/react";

interface Cuota {
    id: number;
    periodo: string;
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
    email_tutor: string;
    anio: number;
    telefono: string;
    estado: Estado;
    cuotas_cadete: CuotaCadete[];
}

interface Props {
    cadete: Cadete;
}

export default function Show({ cadete }: Props) {
    return (
        <div>
            <h1>
                {cadete.apellido} {} {cadete.nombre}
            </h1>
            <p>DNI: {cadete.dni}</p>
            <p>Estado: {cadete.estado.nombre}</p>
            <h2>Cuotas</h2>
            <ul>
                {cadete.cuotas_cadete.map((registro) => (
                    <li key={registro.id}>
                        {registro.cuota.periodo}
                        {registro.estado.nombre}
                    </li>
                ))}
            </ul>
            <Link href="/cadetes">Volver</Link>
        </div>
    );
}
