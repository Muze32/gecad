import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { AlertTriangle, Filter, KeyRound, Loader2, Pencil, Search, ShieldCheck, ShieldPlus, Trash2, X } from 'lucide-react';
import FlashMessage from '@/components/FlashMessage';

interface Permission {
    id: number;
    name: string;
    guard_name: string;
    created_at: string;
}

interface IndexProps {
    permissions: Permission[];
}

export default function Index({ permissions }: IndexProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [actionFilter, setActionFilter] = useState('all');
    const [editingId, setEditingId] = useState<number | null>(null);

    const { data, setData, post, put, reset, processing, errors, clearErrors } = useForm({
        name: '',
    });

    const startEdit = (permission: Permission) => {
        clearErrors();
        setEditingId(permission.id);
        setData('name', permission.name);
    };

    const cancelEdit = () => {
        clearErrors();
        setEditingId(null);
        reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            put(`/permissions/${editingId}`, {
                onSuccess: () => {
                    setEditingId(null);
                    reset();
                },
            });
        } else {
            post('/permissions', {
                onSuccess: () => reset(),
            });
        }
    };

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
        router.delete(`/permissions/${idSeleccionado}`, {
            onSuccess: () => {
                setIsModalOpen(false);
                if (editingId === idSeleccionado) {
                    cancelEdit();
                }
                setIdSeleccionado(null);
            },
            onFinish: () => setIsDeleting(false),
        });
    };

    const filteredPermissions = permissions.filter((perm) => {
        const matchesSearch = perm.name.toLowerCase().includes(searchQuery.toLowerCase());
        if (actionFilter === 'all') return matchesSearch;
        return matchesSearch && perm.name.toLowerCase().startsWith(actionFilter);
    });

    return (
        <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
            {/* Encabezado Principal */}
            <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    <KeyRound className="w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Permisos del Sistema
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Capacidades atómicas utilizadas para proteger rutas, controladores y acciones.
                    </p>
                </div>
            </div>

            <FlashMessage />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* COLUMNA IZQUIERDA: Formulario dinámico de Alta/Edición */}
                <div
                    className={`border rounded-xl p-5 bg-white dark:bg-slate-900 shadow-sm space-y-4 transition-colors ${
                        editingId
                            ? 'border-amber-500/50 ring-1 ring-amber-500/20'
                            : 'border-slate-200 dark:border-slate-800'
                    }`}
                >
                    <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
                        <div
                            className={`p-2 rounded-lg ${
                                editingId
                                    ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                                    : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                            }`}
                        >
                            {editingId ? <Pencil className="w-4 h-4" /> : <ShieldPlus className="w-4 h-4" />}
                        </div>
                        <div>
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                                {editingId ? 'Modificar Permiso' : 'Registrar Permiso'}
                            </h2>
                            <p className="text-xs text-muted-foreground">
                                {editingId ? `Editando registro #${editingId}` : 'Añade una nueva capacidad al sistema'}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="permission-name" className="text-xs font-semibold text-muted-foreground uppercase">
                                Nombre Clave
                            </Label>
                            <Input
                                id="permission-name"
                                placeholder="Ej: listar cadetes, crear cuotas"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="font-mono text-sm bg-white dark:bg-slate-950"
                            />
                            {errors.name && <p className="text-destructive text-xs">{errors.name}</p>}
                        </div>

                        <div className="flex gap-2 pt-1">
                            <Button
                                type="submit"
                                disabled={processing}
                                className={`flex-1 text-white ${
                                    editingId
                                        ? 'bg-amber-600 hover:bg-amber-700'
                                        : 'bg-indigo-600 hover:bg-indigo-700'
                                }`}
                            >
                                {processing ? 'Guardando...' : editingId ? 'Actualizar' : 'Guardar Permiso'}
                            </Button>
                            {editingId && (
                                <Button type="button" variant="outline" onClick={cancelEdit}>
                                    Cancelar
                                </Button>
                            )}
                        </div>
                    </form>
                </div>

                {/* COLUMNA DERECHA: Tabla con Buscadores */}
                <div className="lg:col-span-2 space-y-4">
                    {/* Barra de Filtros */}
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="relative w-full sm:flex-1">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Filtrar por nombre o módulo..."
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

                        <div className="w-full sm:w-[200px]">
                            <Select value={actionFilter} onValueChange={setActionFilter}>
                                <SelectTrigger className="h-10 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center gap-2">
                                        <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                                        <SelectValue placeholder="Acción" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Todas las acciones</SelectItem>
                                    <SelectItem value="listar">Listar (index)</SelectItem>
                                    <SelectItem value="ver">Lectura (show)</SelectItem>
                                    <SelectItem value="crear">Inserción (create)</SelectItem>
                                    <SelectItem value="editar">Modificación (edit)</SelectItem>
                                    <SelectItem value="eliminar">Eliminación (delete)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Tabla */}
                    <div className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
                        <Table>
                            <TableHeader className="bg-slate-50/80 dark:bg-slate-950/50">
                                <TableRow className="border-slate-200 dark:border-slate-800">
                                    <TableHead className="w-[70px]">ID</TableHead>
                                    <TableHead>Identificador Interno</TableHead>
                                    <TableHead className="w-[100px]">Guard</TableHead>
                                    <TableHead className="text-right">Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredPermissions.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                                            Ningún permiso coincide con los filtros aplicados.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredPermissions.map((perm) => {
                                        const isBeingEdited = editingId === perm.id;
                                        return (
                                            <TableRow
                                                key={perm.id}
                                                className={`border-slate-200 dark:border-slate-800 transition-colors ${
                                                    isBeingEdited
                                                        ? 'bg-amber-500/10 hover:bg-amber-500/15'
                                                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                                                }`}
                                            >
                                                <TableCell className="text-muted-foreground font-mono text-xs">
                                                    #{perm.id}
                                                </TableCell>
                                                <TableCell>
                                                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                                                        <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
                                                        {perm.name}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className="font-mono text-xs text-muted-foreground">
                                                        {perm.guard_name}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right space-x-1 whitespace-nowrap">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => startEdit(perm)}
                                                        disabled={isBeingEdited}
                                                        className="h-8 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                                                        title="Editar permiso"
                                                    >
                                                        <Pencil className="w-4 h-4 mr-1.5" />
                                                        Editar
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => handleDelete(perm.id)}
                                                        className="h-8 text-red-600 dark:text-red-400 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
                                                        title="Eliminar permiso"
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

                    <div className="text-xs text-muted-foreground text-right">
                        Resultados encontrados: <strong className="text-foreground">{filteredPermissions.length}</strong> de {permissions.length}
                    </div>
                </div>
            </div>

            {/* Modal de Confirmación */}
            <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <AlertDialogContent className="sm:max-w-[425px]">
                    <AlertDialogHeader>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-red-500/10 text-red-600 dark:text-red-400 rounded-full">
                                <AlertTriangle className="w-5 h-5" />
                            </div>
                            <AlertDialogTitle className="text-xl">¿Eliminar permiso?</AlertDialogTitle>
                        </div>
                        <AlertDialogDescription className="text-sm text-muted-foreground leading-relaxed">
                            Estás a punto de borrar este permiso permanentemente. Esta acción podría afectar el acceso a rutas protegidas.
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
                                "Sí, eliminar permiso"
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}