import { Link, router } from "@inertiajs/react";

interface Cadete {
    id: number;
    apellido: string;
    nombre: string;
    dni: string;
    anio: number;
}

interface Props {
    cadetes: Cadete[];
    flash?: {
        success?: string;
    };
}

export default function Index({ cadetes, flash }: Props) {
    const eliminar = (id: number) => {
        if (confirm("¿Está seguro de eliminar este cadete?")) {
            router.delete(`/cadetes/${id}`);
        }
    };

    return (
        <div>
            <h1>Cadetes</h1>

            <Link href="/cadetes/create">Nuevo cadete</Link>

            {flash?.success && <div>{flash.success}</div>}

            <table>
                <thead>
                    <tr>
                        <th>Codigo</th>
                        <th>Nombre</th>
                        <th>Año</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {cadetes.map((cadete) => (
                        <tr key={cadete.id}>
                            <td>{cadete.dni}</td>
                            <td>{cadete.apellido + cadete.nombre}</td>
                            <td>{cadete.anio}</td>
                            <td>
                                <Link href={`/cadetes/${cadete.id}/edit`}>
                                    Editar cadete
                                </Link>
                                <button onClick={() => eliminar(cadete.id)}>
                                    Eliminar cadete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
