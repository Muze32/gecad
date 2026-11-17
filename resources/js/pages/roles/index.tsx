import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Eye, Loader2, Pencil, Plus, Search, Shield, ShieldCheck, Trash2, X } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import FlashMessage from '@/components/FlashMessage';

interface Permission {
    id: number;
    name: string;
}

interface Role {
    id: number;
    name: string;
    permissions: Permission[];
}

export default function Index({ roles }: { roles: Role[] }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [idSeleccionado, setIdSeleccionado] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = (id: number) => {
        setIdSeleccionado(id);
        setIsModalOpen(true);
    };

    const ejecutarEliminacion = () => {
        if (!idSeleccionado) return;
        setIsDeleting(true);
        router.delete(`/roles/${idSeleccionado}`, {
            onSuccess: () => {
                setIsModalOpen(false);
                setIdSeleccionado(null);
            },
            onFinish: () => setIsDeleting(false),
        });
    };

    const filteredRoles = roles.filter((role) => {
        const query = searchQuery.toLowerCase();
        const matchesRoleName = role.name.toLowerCase().includes(query);
        const matchesPermission = role.permissions.some((p) =>
            p.name.toLowerCase().includes(query)
        );
        return matchesRoleName || matchesPermission;
    });

    const MAX_VISIBLE_PERMISSIONS = 4;

    return (
        <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
            {/* Encabezado Principal */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                        <Shield className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Roles del Sistema
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Configura los perfiles de acceso y sus permisos asociados.
                        </p>
                    </div>
                </div>

                <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm">
                    <Link href="/roles/create">
                        <Plus className="w-4 h-4 mr-2" />
                        Nuevo Rol
                    </Link>
                </Button>
            </div>

            <FlashMessage />

            {/* Barra de herramientas */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por nombre de rol o permiso..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 pr-9 h-10 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>
                <div className="text-sm text-muted-foreground">
                    Mostrando <strong className="text-foreground">{filteredRoles.length}</strong> de {roles.length} roles
                </div>
            </div>

            {/* Tabla de Datos */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-slate-50/80 dark:bg-slate-950/50">
                        <TableRow className="border-slate-200 dark:border-slate-800">
                            <TableHead className="w-[70px]">ID</TableHead>
                            <TableHead className="w-[220px]">Nombre del Rol</TableHead>
                            <TableHead>Permisos Asignados</TableHead>
                            <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredRoles.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                                    No se encontraron roles que coincidan con la búsqueda.
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredRoles.map((role) => {
                                const visiblePerms = role.permissions.slice(0, MAX_VISIBLE_PERMISSIONS);
                                const remainingCount = role.permissions.length - MAX_VISIBLE_PERMISSIONS;

                                return (
                                    <TableRow
                                        key={role.id}
                                        className="border-slate-200 dark:border-slate-800 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                                    >
                                        <TableCell className="font-mono text-xs text-muted-foreground">
                                            #{role.id}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2.5">
                                                <div className="p-1.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                                                    <ShieldCheck className="w-4 h-4" />
                                                </div>
                                                <span className="font-semibold capitalize text-slate-900 dark:text-slate-100">
                                                    {role.name}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {role.permissions.length === 0 ? (
                                                <span className="text-xs italic text-muted-foreground">
                                                    Sin permisos asignados
                                                </span>
                                            ) : (
                                                <div className="flex flex-wrap items-center gap-1.5 max-w-xl">
                                                    {visiblePerms.map((p) => (
                                                        <span
                                                            key={p.id}
                                                            className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                                                        >
                                                            {p.name}
                                                        </span>
                                                    ))}
                                                    {remainingCount > 0 && (
                                                        <Badge
                                                            variant="secondary"
                                                            className="text-xs font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20"
                                                        >
                                                            +{remainingCount} más
                                                        </Badge>
                                                    )}
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right space-x-1 whitespace-nowrap">
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                                                title="Ver detalles del rol"
                                            >
                                                <Link href={`/roles/${role.id}`}>
                                                    <Eye className="w-4 h-4 mr-1.5" />
                                                    Ver
                                                </Link>
                                            </Button>

                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                                                title="Editar rol"
                                            >
                                                <Link href={`/roles/${role.id}/edit`}>
                                                    <Pencil className="w-4 h-4 mr-1.5" />
                                                    Editar
                                                </Link>
                                            </Button>

                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleDelete(role.id)}
                                                className="h-8 text-red-600 dark:text-red-400 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
                                                title="Eliminar rol"
                                            >
                                                <Trash2 className="w-4 h-4 mr-1.5" />
                                                Eliminar
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Modal de Confirmación */}
            <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <AlertDialogContent className="sm:max-w-[425px]">
                    <AlertDialogHeader>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-red-500/10 text-red-600 dark:text-red-400 rounded-full">
                                <AlertTriangle className="w-5 h-5" />
                            </div>
                            <AlertDialogTitle className="text-xl">¿Eliminar rol?</AlertDialogTitle>
                        </div>
                        <AlertDialogDescription className="text-sm text-muted-foreground leading-relaxed">
                            Estás a punto de borrar este rol permanentemente. Los usuarios que lo tengan asignado perderán sus permisos asociados.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="mt-4 gap-2 sm:gap-0">
                        <AlertDialogCancel disabled={isDeleting} onClick={() => setIsModalOpen(false)}>
                            Volver
                        </AlertDialogCancel>
                        <AlertDialogAction
                            disabled={isDeleting}
                            onClick={(e) => {
                                e.preventDefault();
                                ejecutarEliminacion();
                            }}
                            className="bg-red-600 hover:bg-red-700 text-white font-medium"
                        >
                            {isDeleting ? (
                                <div className="flex items-center justify-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Eliminando...</span>
                                </div>
                            ) : (
                                "Sí, eliminar rol"
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}