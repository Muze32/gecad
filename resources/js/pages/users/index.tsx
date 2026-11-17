import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { AlertTriangle, Eye, Loader2, Pencil, Plus, Search, Shield, Trash2, Users, X } from 'lucide-react';
import FlashMessage from '@/components/FlashMessage';

interface Role {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    roles: Role[];
}

interface IndexProps {
    users: User[];
}

export default function Index({ users }: IndexProps) {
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
        router.delete(`/users/${idSeleccionado}`, {
            onSuccess: () => {
                setIsModalOpen(false);
                setIdSeleccionado(null);
            },
            onFinish: () => setIsDeleting(false),
        });
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase();
    };

    const filteredUsers = users.filter((user) => {
        const query = searchQuery.toLowerCase();
        const matchesName = user.name.toLowerCase().includes(query);
        const matchesEmail = user.email.toLowerCase().includes(query);
        const matchesRole = user.roles.some((role) =>
            role.name.toLowerCase().includes(query)
        );
        return matchesName || matchesEmail || matchesRole;
    });

    return (
        <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Usuarios y Accesos
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Administra las cuentas del sistema y sus roles asignados.
                        </p>
                    </div>
                </div>

                <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm">
                    <Link href="/users/create">
                        <Plus className="w-4 h-4 mr-2" />
                        Registrar Usuario
                    </Link>
                </Button>
            </div>

            <FlashMessage />

            {/* Barra de búsqueda y contador */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por nombre, correo o rol..."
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
                    Mostrando <strong className="text-foreground">{filteredUsers.length}</strong> de {users.length} usuarios
                </div>
            </div>

            {/* Tabla */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-slate-50/80 dark:bg-slate-950/50">
                        <TableRow className="border-slate-200 dark:border-slate-800">
                            <TableHead className="w-[70px]">ID</TableHead>
                            <TableHead>Usuario</TableHead>
                            <TableHead>Roles Asignados</TableHead>
                            <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredUsers.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                                    No se encontraron usuarios que coincidan con la búsqueda.
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredUsers.map((user) => (
                                <TableRow
                                    key={user.id}
                                    className="border-slate-200 dark:border-slate-800 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                                >
                                    <TableCell className="font-mono text-xs text-muted-foreground">
                                        #{user.id}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 flex items-center justify-center text-xs font-bold shrink-0">
                                                {getInitials(user.name)}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-slate-900 dark:text-slate-100">
                                                    {user.name}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    {user.email}
                                                </span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1.5">
                                            {user.roles.length === 0 ? (
                                                <span className="text-xs italic text-muted-foreground">
                                                    Sin roles asignados
                                                </span>
                                            ) : (
                                                user.roles.map((role) => (
                                                    <Badge
                                                        key={role.id}
                                                        variant="secondary"
                                                        className="bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20 capitalize font-medium gap-1"
                                                    >
                                                        <Shield className="w-3 h-3" />
                                                        {role.name}
                                                    </Badge>
                                                ))
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right space-x-1 whitespace-nowrap">
                                        <Button
                                            asChild
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                                            title="Ver ficha del usuario"
                                        >
                                            <Link href={`/users/${user.id}`}>
                                                <Eye className="w-4 h-4 mr-1.5" />
                                                Ver
                                            </Link>
                                        </Button>

                                        <Button
                                            asChild
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                                            title="Editar usuario"
                                        >
                                            <Link href={`/users/${user.id}/edit`}>
                                                <Pencil className="w-4 h-4 mr-1.5" />
                                                Editar
                                            </Link>
                                        </Button>

                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleDelete(user.id)}
                                            className="h-8 text-red-600 dark:text-red-400 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
                                            title="Eliminar usuario"
                                        >
                                            <Trash2 className="w-4 h-4 mr-1.5" />
                                            Eliminar
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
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
                            <AlertDialogTitle className="text-xl">¿Eliminar usuario?</AlertDialogTitle>
                        </div>
                        <AlertDialogDescription className="text-sm text-muted-foreground leading-relaxed">
                            Estás a punto de borrar esta cuenta de usuario permanentemente. Esta acción no se puede deshacer.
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
                                "Sí, eliminar usuario"
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}