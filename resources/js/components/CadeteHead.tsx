import { TableHead } from "@/components/ui/table";
import { ArrowUp, ArrowUpDown, ArrowDown } from "lucide-react";

interface Props {
    campo: string;
    orden: string;
    direccion: string;
    ordenarPor: (campo: string) => void;
    texto: string;
}

export default function CadeteHead({
    campo,
    orden,
    direccion,
    ordenarPor,
    texto,
}: Props) {
    return (
        <TableHead
            onClick={() => ordenarPor(campo)}
            className="px-6 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider cursor-pointer select-none hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
            <div className="flex items-center gap-1.5">
                <span>{texto}</span>
                {/* Evaluamos qué icono mostrar según el estado actual */}
                {orden !== campo ? (
                    // Si no se está ordenando por este campo, icono neutral y sutil
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                ) : direccion === "asc" ? (
                    // Si está en ascendente, flecha arriba activa
                    <ArrowUp className="w-3.5 h-3.5 text-slate-900 dark:text-slate-100 font-bold" />
                ) : (
                    // Si está en descendente, flecha abajo activa
                    <ArrowDown className="w-3.5 h-3.5 text-slate-900 dark:text-slate-100 font-bold" />
                )}
            </div>
        </TableHead>
    );
}