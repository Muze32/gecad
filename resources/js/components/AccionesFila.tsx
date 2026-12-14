import { Link } from "@inertiajs/react";
import { Pencil, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AccionesFilaProps {
    editHref: string;
    desactivado?: boolean;
    onHabilitar?: () => void;
    onEliminar?: () => void;
    canEdit?: boolean;
    canDelete?: boolean;
    canRestore?: boolean;
}

export default function AccionesFila({
    editHref,
    desactivado = false,
    onHabilitar,
    onEliminar,
    canEdit = true,
    canDelete = true,
    canRestore = true,
}: AccionesFilaProps) {
    return (
        <div className="inline-flex items-center justify-end gap-1.5">
            {canEdit && (
                <Button asChild size="sm" variant="outline" title="Editar">
                    <Link href={editHref}>
                        <Pencil className="w-3.5 h-3.5" />
                    </Link>
                </Button>
            )}

            {desactivado ? (
                canRestore &&
                onHabilitar && (
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={onHabilitar}
                        title="Habilitar"
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                    </Button>
                )
            ) : (
                canDelete &&
                onEliminar && (
                    <Button
                        size="sm"
                        variant="destructive"
                        onClick={onEliminar}
                        title="Eliminar"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                )
            )}
        </div>
    );
}