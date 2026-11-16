// components/CampoFiltroTexto.tsx
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";

interface Props {
    campo: string;
    value: string;
    onChange: (valor: string) => void;
}

export default function CampoFiltroTexto({
    campo,
    value,
    onChange,
}: Props) {
    return (
        <div className="w-full space-y-1.5">
            <Label
                htmlFor={"filtro-" + campo}
                className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider"
            >
                Buscar por {campo}
            </Label>
            <div className="relative">
                <Search className="absolute inset-y-0 left-3 my-auto w-4 h-4 text-slate-400 pointer-events-none" />
                <Input
                    id={"filtro-" + campo}
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={"Escriba el " + campo + "..."}
                    className="pl-9 bg-background dark:bg-slate-950 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500"
                />
            </div>
        </div>
    );
}
