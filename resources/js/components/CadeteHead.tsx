import { TableHead } from "@/components/ui/table";
import { ArrowUp, ArrowUpDown, ArrowDown } from "lucide-react";

interface Props {
    campo: string;
    orden: string;
    direccion: string;
    ordenarPor: (campo: string) => void;
    texto: string;
}

export default function FlashMessage({
    campo,
    orden,
    direccion,
    ordenarPor,
    texto,
}: Props) {
    return (
        <TableHead
            onClick={() => ordenarPor(campo)}
            className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none"
        >
            <div className="flex items-center gap-1.5">
                <span>{texto}</span>
                {/* Evaluamos qué icono mostrar según el estado actual */}
                {orden !== campo ? (
                    // Si no se está ordenando por este campo, mostramos el icono neutral
                    <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                ) : direccion === "asc" ? (
                    // Si está en ascendente, flecha arriba en un color más oscuro/activo
                    <ArrowUp className="w-3.5 h-3.5 text-gray-700 font-bold" />
                ) : (
                    // Si está en descendente, flecha abajo activa
                    <ArrowDown className="w-3.5 h-3.5 text-gray-700 font-bold" />
                )}
            </div>
        </TableHead>
    );
}
