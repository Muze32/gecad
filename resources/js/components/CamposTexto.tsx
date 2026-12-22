import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CampoTexto } from "@/types/formularios";

type Props<T extends Record<string, any>> = {
    campos: CampoTexto[];
    data: T;
    setData?: (key: keyof T, value: string) => void;
    errors?: Partial<Record<keyof T, string>>;
    readOnly?: boolean;
};

export function CamposTexto<T extends Record<string, any>>({
    campos,
    data,
    setData,
    errors,
    readOnly = false,
}: Props<T>) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {campos.map((campo) => (
                <div key={campo.key} className="space-y-1.5">
                    <Label htmlFor={campo.key}>
                        {campo.label}
                    </Label>

                    <Input
                        id={campo.key}
                        type={campo.type ?? "text"}
                        value={data[campo.key] ?? ""}
                        placeholder={campo.placeholder}
                        readOnly={readOnly}
                        onChange={(e) =>
                            setData?.(
                                campo.key as keyof T,
                                e.target.value
                            )
                        }
                    />

                    {errors?.[campo.key] && (
                        <p className="text-xs text-red-400">
                            {errors[campo.key]}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}