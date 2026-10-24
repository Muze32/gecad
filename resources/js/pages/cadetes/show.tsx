import { Link } from "@inertiajs/react";

interface Cuota {
    id: number;
    periodo: string;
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
    cuotas: Cuota[];
}

interface Props {
    cadete: Cadete;
    estado: string;
}

export default function Show({ cadete, estado }: Props) {
    return (
        <div>
            <h1>
                {cadete.apellido} {} {cadete.nombre}
            </h1>
            <p>DNI: {cadete.dni}</p>
            <p>Estado: {estado}</p>
            <h2>Cuotas</h2>
            <ul>
                {cadete.cuotas.map((cuota) => (
                    <li key={cuota.id}>
                        {cuota.periodo}
                    </li>
                ))}
            </ul>
            <Link href="/cadetes">Volver</Link>
        </div>
    );
}
