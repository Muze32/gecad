import { Link } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Mail, Pencil, Shield, ShieldCheck, UserCheck } from 'lucide-react';

interface Role {
    id: number;
    name: string;
}

interface Permission {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    roles: Role[];
}

interface ShowProps {
    user: User;
    permissions: Permission[];
}

export default function Show({ user, permissions }: ShowProps) {
    const initials = user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
        <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                    <Link href="/users">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Volver al listado
                    </Link>
                </Button>
            </div>

            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 flex items-center justify-center text-lg font-bold shrink-0">
                                {initials}
                            </div>
                            <div>
                                <CardTitle className="text-xl text-slate-900 dark:text-white">
                                    {user.name}
                                </CardTitle>
                                <CardDescription className="flex items-center gap-1.5 mt-1">
                                    <Mail className="w-3.5 h-3.5" />
                                    {user.email}
                                </CardDescription>
                            </div>
                        </div>
                        <Badge variant="outline" className="w-fit font-mono text-xs text-muted-foreground">
                            ID #{user.id}
                        </Badge>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6 pt-6">
                    {/* Roles Activos */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            <UserCheck className="w-4 h-4 text-indigo-500" />
                            <span>Roles Asignados ({user.roles.length})</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {user.roles.length === 0 ? (
                                <p className="text-sm italic text-muted-foreground">
                                    Este usuario no posee roles asignados actualmente.
                                </p>
                            ) : (
                                user.roles.map((role) => (
                                    <Badge
                                        key={role.id}
                                        variant="secondary"
                                        className="bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20 capitalize text-sm py-1 px-3 gap-1.5"
                                    >
                                        <Shield className="w-3.5 h-3.5" />
                                        {role.name}
                                    </Badge>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Permisos Heredados */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            <ShieldCheck className="w-4 h-4 text-emerald-500" />
                            <span>Permisos Efectivos Heredados ({permissions.length})</span>
                        </div>

                        {permissions.length === 0 ? (
                            <div className="p-4 rounded-lg border border-red-500/20 bg-red-500/5 text-sm text-red-600 dark:text-red-400">
                                El usuario no posee permisos efectivos. No podrá realizar acciones protegidas en el sistema.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-56 overflow-y-auto p-3 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50/50 dark:bg-slate-950/50">
                                {permissions.map((perm) => (
                                    <div
                                        key={perm.id}
                                        className="flex items-center gap-2 text-xs font-mono px-2.5 py-2 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 truncate"
                                        title={perm.name}
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                        <span className="truncate">{perm.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="flex gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 justify-end">
                        <Button variant="outline" asChild>
                            <Link href="/users">Cerrar</Link>
                        </Button>
                        <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white">
                            <Link href={`/users/${user.id}/edit`}>
                                <Pencil className="w-4 h-4 mr-2" />
                                Modificar Accesos
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}