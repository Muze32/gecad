import { useMemo, useState } from 'react';
import { useForm, Link } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Search, Shield, ShieldCheck } from 'lucide-react';

interface Permission {
    id: number;
    name: string;
}

interface Role {
    id: number;
    name: string;
}

interface EditProps {
    role: Role;
    permissions: Permission[];
    rolePermissions: string[];
}

export default function Edit({ role, permissions, rolePermissions }: EditProps) {
    const [permFilter, setPermFilter] = useState('');

    const { data, setData, put, processing, errors } = useForm({
        name: role.name,
        permissions: rolePermissions,
    });

    const handleCheckboxChange = (name: string, checked: boolean) => {
        if (checked) {
            setData('permissions', [...data.permissions, name]);
        } else {
            setData('permissions', data.permissions.filter((p) => p !== name));
        }
    };

    const groupedPermissions = useMemo(() => {
        const filtered = permissions.filter((p) =>
            p.name.toLowerCase().includes(permFilter.toLowerCase())
        );

        const groups: Record<string, Permission[]> = {};
        filtered.forEach((perm) => {
            const separator = perm.name.includes('.') ? '.' : perm.name.includes('_') ? '_' : ' ';
            const parts = perm.name.split(separator);
            const moduleName = parts.length > 1 ? parts[0] : 'General';
            if (!groups[moduleName]) groups[moduleName] = [];
            groups[moduleName].push(perm);
        });

        return groups;
    }, [permissions, permFilter]);

    const toggleGroup = (groupPerms: Permission[]) => {
        const names = groupPerms.map((p) => p.name);
        const allSelected = names.every((name) => data.permissions.includes(name));

        if (allSelected) {
            setData('permissions', data.permissions.filter((p) => !names.includes(p)));
        } else {
            const merged = Array.from(new Set([...data.permissions, ...names]));
            setData('permissions', merged);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/roles/${role.id}`);
    };

    return (
        <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
            <div>
                <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                    <Link href="/roles">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Volver al listado
                    </Link>
                </Button>
            </div>

            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                <CardHeader className="border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                            <Shield className="w-5 h-5" />
                        </div>
                        <div>
                            <CardTitle className="text-xl">Editar Rol</CardTitle>
                            <CardDescription>
                                Modificando la configuración y permisos de <strong className="capitalize">{role.name}</strong>.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="pt-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2 max-w-md">
                            <Label htmlFor="name">Nombre del Rol</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="bg-white dark:bg-slate-950"
                            />
                            {errors.name && <p className="text-destructive text-xs">{errors.name}</p>}
                        </div>

                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4 text-indigo-500" />
                                    <Label className="text-base font-semibold">Modificar Permisos</Label>
                                    <Badge variant="secondary" className="bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                                        {data.permissions.length} / {permissions.length}
                                    </Badge>
                                </div>

                                <div className="relative w-full sm:w-64">
                                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        placeholder="Filtrar permisos..."
                                        value={permFilter}
                                        onChange={(e) => setPermFilter(e.target.value)}
                                        className="pl-8 h-8 text-xs bg-white dark:bg-slate-950"
                                    />
                                </div>
                            </div>

                            {Object.keys(groupedPermissions).length === 0 ? (
                                <p className="text-sm italic text-muted-foreground py-4 text-center">
                                    No se encontraron permisos con ese criterio.
                                </p>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.entries(groupedPermissions).map(([moduleName, groupPerms]) => {
                                        const allSelected = groupPerms.every((p) =>
                                            data.permissions.includes(p.name)
                                        );
                                        return (
                                            <div
                                                key={moduleName}
                                                className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3"
                                            >
                                                <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 pb-2">
                                                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                                        {moduleName}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleGroup(groupPerms)}
                                                        className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                                                    >
                                                        {allSelected ? 'Quitar todos' : 'Seleccionar todos'}
                                                    </button>
                                                </div>

                                                <div className="grid grid-cols-1 gap-2">
                                                    {groupPerms.map((permission) => {
                                                        const isChecked = data.permissions.includes(permission.name);
                                                        return (
                                                            <label
                                                                key={permission.id}
                                                                htmlFor={`perm-${permission.id}`}
                                                                className={`flex items-center gap-2.5 p-2 rounded-md border text-xs font-mono cursor-pointer transition-colors ${
                                                                    isChecked
                                                                        ? 'border-indigo-500/50 bg-indigo-500/10 text-indigo-950 dark:text-indigo-100'
                                                                        : 'border-transparent hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300'
                                                                }`}
                                                            >
                                                                <Checkbox
                                                                    id={`perm-${permission.id}`}
                                                                    checked={isChecked}
                                                                    onCheckedChange={(checked) =>
                                                                        handleCheckboxChange(permission.name, !!checked)
                                                                    }
                                                                />
                                                                <span className="truncate select-none">{permission.name}</span>
                                                            </label>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                            <Button variant="outline" asChild>
                                <Link href="/roles">Cancelar</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white"
                            >
                                {processing ? 'Guardando...' : 'Actualizar Rol'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}