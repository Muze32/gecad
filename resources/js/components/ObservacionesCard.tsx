import { FileText } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props {
    value: string;
    onChange?: (value: string) => void;
    error?: string;
    descripcion?: string;
    placeholder?: string;
    id?: string;
    readOnly?: boolean;
}

export default function ObservacionesCard({
    value,
    onChange,
    error,
    descripcion = "Notas internas, acuerdos o aclaraciones adicionales.",
    placeholder = "Escribir observaciones...",
    id = "observaciones",
    readOnly = false,
}: Props) {
    return (
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    Observaciones
                </CardTitle>
                <CardDescription>{descripcion}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-1.5">
                <Label htmlFor={id}>Observaciones</Label>
                <Textarea
                    id={id}
                    rows={4}
                    value={value}
                    readOnly={readOnly}
                    placeholder={placeholder}
                    onChange={(e) => onChange?.(e.target.value)}
                    className="min-h-25 bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 read-only:opacity-80"
                />
                {error && <p className="text-xs text-red-400">{error}</p>}
            </CardContent>
        </Card>
    );
}
