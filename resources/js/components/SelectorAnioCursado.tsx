import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  value: string;
  onChange: (anio: string) => void;
  maxAnio: number;
  label?: string;
  className?: string;
}

export default function SelectorAnioCursado({
  value,
  onChange,
  maxAnio,
  label = "Filtrar por año",
  className = "w-full sm:w-40",
}: Props) {
  return (
    <div className={className}>
      <Label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-slate-700 dark:text-slate-300">
        {label}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
          <SelectValue placeholder="Seleccionar año" />
        </SelectTrigger>
        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          {Array.from({ length: Math.max(maxAnio, 1) }, (_, index) => {
            const anio = index + 1;
            return (
              <SelectItem key={anio} value={String(anio)}>
                {anio}° año
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}