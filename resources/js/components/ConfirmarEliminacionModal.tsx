import { Loader2 } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ConfirmarEliminacionModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    isDeleting?: boolean;
    entityName?: string;
    title?: string;
    description?: string;
    confirmText?: string;
    cancelText?: string;
}

export default function ConfirmarEliminacionModal({
    open,
    onOpenChange,
    onConfirm,
    isDeleting = false,
    entityName = "registro",
    title,
    description,
    confirmText,
    cancelText = "Volver",
}: ConfirmarEliminacionModalProps) {
    const tituloFinal = title ?? `¿Eliminar ${entityName}?`;
    const descripcionFinal =
        description ??
        `Esta acción no se puede deshacer. Se eliminarán los datos del ${entityName} seleccionado.`;
    const textoConfirmar = confirmText ?? `Sí, eliminar ${entityName}`;

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
                <AlertDialogHeader>
                    <AlertDialogTitle>{tituloFinal}</AlertDialogTitle>
                    <AlertDialogDescription className="text-muted-foreground">
                        {descripcionFinal}
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel
                        disabled={isDeleting}
                        className="bg-background dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                    >
                        {cancelText}
                    </AlertDialogCancel>

                    <AlertDialogAction
                        disabled={isDeleting}
                        onClick={(e) => {
                            e.preventDefault();
                            onConfirm();
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                    >
                        {isDeleting ? (
                            <div className="flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Eliminando...
                            </div>
                        ) : (
                            textoConfirmar
                        )}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}