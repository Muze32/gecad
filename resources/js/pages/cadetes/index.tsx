import { Link } from "@inertiajs/react";

interface Cadete {
    id: number;
    apellido: string;
    nombre: string;
    dni: string;
    anio: number;
}

interface Props {
    cadetes: Cadete[];
}

export default function Index({ cadetes }: Props) {
    return (
        <div>
            <h1>Cadetes</h1>

            <Link href="/cadetes/create">Nuevo cadete</Link>

            <table>
                <thead>
                    <tr>
                        <th>Codigo</th>
                        <th>Nombre</th>
                        <th>Año</th>
                    </tr>
                </thead>

                <tbody>
                    {cadetes.map((cadete) => (
                        <tr key={cadete.id}>
                            <td>{cadete.dni}</td>
                            <td>{cadete.apellido + cadete.nombre}</td>
                            <td>{cadete.anio}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
