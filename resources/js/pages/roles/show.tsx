import { Link } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Pencil, Shield, ShieldCheck } from 'lucide-react';

interface Permission {
    id: number;
    name: string;
}

interface Role {
    id: number;
    name: string;
    permissions: Permission[];
}

export default function Show({ role }: { role: Role }) {
    return (
        <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-6">
            <div>
                <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                    <Link href="/roles">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Volver al listado
                    </Link>
                </Button>
            </div>

            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                                <Shield className="w-6 h-6" />
                            </div>
                            <div>
                                <CardTitle className="text-xl capitalize text-slate-900 dark:text-white">
                                    {role.name}
                                </CardTitle>
                                <CardDescription className="mt-0.5">
                                    Perfil de seguridad y capacidades habilitadas en el sistema.
                                </CardDescription>
                            </div>
                        </div>
                        <Badge variant="outline" className="w-fit font-mono text-xs text-muted-foreground">
                            ID #{role.id}
                        </Badge>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6 pt-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            <ShieldCheck className="w-4 h-4 text-emerald-500" />
                            <span>Permisos Habilitados ({role.permissions.length})</span>
                        </div>

                        {role.permissions.length === 0 ? (
                            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 text-sm italic text-muted-foreground">
                                Este rol no cuenta con ningún permiso asignado actualmente.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 p-3 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50/50 dark:bg-slate-950/50">
                                {role.permissions.map((permission) => (
                                    <div
                                        key={permission.id}
                                        className="flex items-center gap-2 text-xs font-mono px-2.5 py-2 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 truncate"
                                        title={permission.name}
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                        <span className="truncate">{permission.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 justify-end">
                        <Button variant="outline" asChild>
                            <Link href="/roles">Cerrar</Link>
                        </Button>
                        <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white">
                            <Link href={`/roles/${role.id}/edit`}>
                                <Pencil className="w-4 h-4 mr-2" />
                                Editar Rol
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}