import type { ReactNode } from "react";
import SelectorAnioCursado from "@/components/SelectorAnioCursado";

interface Props {
  anioCursado: string;
  onAnioChange: (anio: string) => void;
  maxAnio: number;
  description: string;
  actions?: ReactNode;
}

export default function CuotasCadeteHeader({
  anioCursado,
  onAnioChange,
  maxAnio,
  description,
  actions,
}: Props) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Cuotas del cadete
        </h2>
        <p className="text-muted-foreground">{description}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 w-full sm:w-auto">
        {actions}
        <SelectorAnioCursado
          value={anioCursado}
          onChange={onAnioChange}
          maxAnio={maxAnio}
        />
      </div>
    </div>
  );
}