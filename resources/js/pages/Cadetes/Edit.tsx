import { Head, Link, useForm, router } from "@inertiajs/react";
import { useState, useEffect, type FormEvent } from "react";
import { Loader2, UserPlus, FileText } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import CuotasCadeteTable from "@/components/CuotasCadeteTable";
import CadetePageHeader from "@/components/CadetePageHeader";
import CuotasCadeteHeader from "@/components/CuotasCadeteHeader";
import TutorCombobox from "@/components/TutorCombobox";
import ObservacionesCard from "@/components/ObservacionesCard";
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogDescription,
    AlertDialogTitle,
    AlertDialogFooter,
    AlertDialogCancel,
    AlertDialogAction,
} from "@/components/ui/alert-dialog";
import type { Estado, Tutor, CuotaCadete, Cadete } from "@/types";

interface Props {
    cadete: Cadete;
    estadoCuotas: Estado[];
    estadoCadetes: Estado[];
    tutores: Tutor[];
    cuotasCadeteAgrupadas: Record<string, CuotaCadete[]>;
}

export default function Edit({
    cadete,
    estadoCuotas,
    estadoCadetes,
    tutores,
    cuotasCadeteAgrupadas,
}: Props) {
    const [anioCursado, setAnioCursado] = useState<string>(String(cadete.anio));
    const cuotasCadete = cuotasCadeteAgrupadas[anioCursado] ?? [];

    const estadoPendienteId =
        estadoCuotas.find((est) =>
            est.nombre.toLowerCase().includes("pendiente"),
        )?.id ??
        estadoCuotas[0]?.id ??
        0;

    useEffect(() => {
        if (cuotasCadete.length === 0) {
            setIsModalOpen(true);
        }
    }, [cuotasCadete.length]);

    const { data, setData, put, processing, errors } = useForm({
        dni: cadete.dni ?? "",
        apellido: cadete.apellido ?? "",
        nombre: cadete.nombre ?? "",
        email: cadete.email ?? "",
        telefono: cadete.telefono ?? "",
        direccion_cursado: cadete.direccion_cursado ?? "",
        direccion_real: cadete.direccion_real ?? "",
        anio: cadete.anio ?? "",
        estado_id: cadete.estado_id ?? "",
        tutor_id: cadete.tutor_id ?? "",
        observaciones: cadete.observaciones ?? "",
        cuotas: cadete.cuotas_cadete.map((registro) => ({
            id: registro.cuota_id,
            estado_id: registro.estado_id ?? estadoPendienteId,
        })),
    });

    const cambiarCuota = (id: number, estado_id: number): void => {
        const existe = data.cuotas.some((cuota) => cuota.id === id);

        const nuevasCuotas = existe
            ? data.cuotas.map((cuota) =>
                  cuota.id === id ? { ...cuota, estado_id } : cuota,
              )
            : [...data.cuotas, { id, estado_id }];

        setData("cuotas", nuevasCuotas);
    };

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const crearCuotasFaltantes = () => {
        setIsGenerating(true);

        router.put(
            `/cadetes/${cadete.id}/generate`,
            { anio_cursado: anioCursado },
            {
                onSuccess: () => {
                    setIsModalOpen(false);
                },
                onFinish: () => {
                    setIsGenerating(false);
                },
            },
        );
    };

    const marcarAnioComoPagado = () => {
        const estadoPagadoId =
            estadoCuotas.find((est) => est.nombre === "Pagada")?.id ?? -1;

        const nuevasCuotas = [...data.cuotas];
        cuotasCadete.forEach((registro) => {
            const index = nuevasCuotas.findIndex(
                (c) => c.id === registro.cuota.id,
            );
            if (index >= 0) {
                nuevasCuotas[index] = {
                    ...nuevasCuotas[index],
                    estado_id: estadoPagadoId,
                };
            } else {
                nuevasCuotas.push({
                    id: registro.cuota.id,
                    estado_id: estadoPagadoId,
                });
            }
        });
        setData("cuotas", nuevasCuotas);
    };

    const valoresEstado = Object.fromEntries(
        data.cuotas.map((c) => [c.id, c.estado_id]),
    );

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(`/cadetes/${cadete.id}`);
    };

    return (
        <>
            <Head title="Editar Cadete" />

            <CadetePageHeader
                title="Editar Cadete"
                description="Modificar la información del cadete en el sistema."
                backHref="/cadetes"
            >
                <form onSubmit={submit} className="space-y-6">
                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                                <UserPlus className="h-5 w-5 text-muted-foreground" />
                                Datos del cadete
                            </CardTitle>
                            <CardDescription>
                                Complete los campos obligatorios para
                                actualizar.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* DNI */}
                            <div className="space-y-1.5">
                                <Label htmlFor="edit-dni">DNI</Label>
                                <Input
                                    id="edit-dni"
                                    type="text"
                                    value={data.dni}
                                    placeholder="Ej: 38123456"
                                    onChange={(e) =>
                                        setData("dni", e.target.value)
                                    }
                                />
                                {errors.dni && (
                                    <p className="text-xs text-red-400">
                                        {errors.dni}
                                    </p>
                                )}
                            </div>

                            {/* Apellido y nombre */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="edit-apellido">
                                        Apellido
                                    </Label>
                                    <Input
                                        id="edit-apellido"
                                        type="text"
                                        value={data.apellido}
                                        placeholder="Ej: Gomez"
                                        onChange={(e) =>
                                            setData("apellido", e.target.value)
                                        }
                                    />
                                    {errors.apellido && (
                                        <p className="text-xs text-red-400">
                                            {errors.apellido}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="edit-nombre">Nombre</Label>
                                    <Input
                                        id="edit-nombre"
                                        type="text"
                                        value={data.nombre}
                                        placeholder="Ej: Juan Manuel"
                                        onChange={(e) =>
                                            setData("nombre", e.target.value)
                                        }
                                    />
                                    {errors.nombre && (
                                        <p className="text-xs text-red-400">
                                            {errors.nombre}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Correo y teléfono */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="edit-email">
                                        Correo Electrónico
                                    </Label>
                                    <Input
                                        id="edit-email"
                                        type="email"
                                        value={data.email}
                                        placeholder="nombre@universidad.edu.ar"
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-400">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="edit-telefono">
                                        Número de teléfono
                                    </Label>
                                    <Input
                                        id="edit-telefono"
                                        type="tel"
                                        value={data.telefono}
                                        placeholder="Ej: 3871234567"
                                        onChange={(e) =>
                                            setData("telefono", e.target.value)
                                        }
                                    />
                                    {errors.telefono && (
                                        <p className="text-xs text-red-400">
                                            {errors.telefono}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Direcciones */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="edit-dir-real">
                                        Dirección real
                                    </Label>
                                    <Input
                                        id="edit-dir-real"
                                        type="text"
                                        value={data.direccion_real}
                                        placeholder="Calle Falsa 123"
                                        onChange={(e) =>
                                            setData(
                                                "direccion_real",
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.direccion_real && (
                                        <p className="text-xs text-red-400">
                                            {errors.direccion_real}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="edit-dir-cursado">
                                        Dirección durante el cursado
                                    </Label>
                                    <Input
                                        id="edit-dir-cursado"
                                        type="text"
                                        value={data.direccion_cursado}
                                        placeholder="Calle Universitaria 456"
                                        onChange={(e) =>
                                            setData(
                                                "direccion_cursado",
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.direccion_cursado && (
                                        <p className="text-xs text-red-400">
                                            {errors.direccion_cursado}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Selects y Estado */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 items-center">
                                {/* 1. Año del cadete */}
                                <div className="space-y-1.5">
                                    <Label className="text-slate-700 dark:text-slate-300">
                                        Año del cadete
                                    </Label>
                                    <Select
                                        value={String(data.anio)}
                                        onValueChange={(anio) =>
                                            setData("anio", Number(anio))
                                        }
                                    >
                                        <SelectTrigger className="h-10 w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Seleccionar año" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            <SelectItem value="1">
                                                1° año
                                            </SelectItem>
                                            <SelectItem value="2">
                                                2° año
                                            </SelectItem>
                                            <SelectItem value="3">
                                                3° año
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* 2. Tutor del cadete */}
                                <div className="space-y-1.5">
                                    <Label className="text-slate-700 dark:text-slate-300">
                                        Tutor del cadete
                                    </Label>
                                    <TutorCombobox
                                        tutores={tutores}
                                        value={data.tutor_id}
                                        onChange={(tutorId) =>
                                            setData("tutor_id", tutorId)
                                        }
                                    />
                                </div>

                                {/* 3. Estado del cadete (Solo lectura / Calculado por cuotas) */}
                                <div className="space-y-1.5">
                                    <Label className="text-slate-700 dark:text-slate-300">
                                        Estado (Automático)
                                    </Label>
                                    <div className="h-10 px-3 flex items-center rounded-md bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm select-none">
                                        {estadoCadetes.find(
                                            (e) => e.id === data.estado_id,
                                        )?.nombre ?? "Calculado por cuotas"}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <ObservacionesCard
                        id="edit-cadete-observaciones"
                        value={data.observaciones}
                        onChange={(val) => setData("observaciones", val)}
                        error={errors.observaciones}
                        descripcion="Notas internas, acuerdos de pago o aclaraciones sobre el cadete."
                        placeholder="Ej: Solicitud de prórroga en cuota de marzo, ajuste por IPC pendiente..."
                    />

                    <CuotasCadeteHeader
                        anioCursado={anioCursado}
                        onAnioChange={setAnioCursado}
                        maxAnio={cadete.anio}
                        description={`Visualize y gestione las cuotas del ${anioCursado}° año del cadete.`}
                        actions={
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="w-full sm:w-auto h-10 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                                onClick={marcarAnioComoPagado}
                            >
                                Marcar {anioCursado}º año como pagado
                            </Button>
                        }
                    />

                    <CuotasCadeteTable
                        cuotas={cuotasCadete}
                        editable={true}
                        estadosCuota={estadoCuotas}
                        valoresEstado={valoresEstado}
                        onCambiarEstadoCuota={cambiarCuota}
                    />

                    {/* Botones de acción */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                        <Button
                            variant="outline"
                            type="button"
                            asChild
                            className="border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                        >
                            <Link href="/cadetes">Cancelar</Link>
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                        >
                            {processing ? "Guardando..." : "Guardar Cadete"}
                        </Button>
                    </div>
                </form>

                <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <AlertDialogContent className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                ¿Generar cuotas faltantes?
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-muted-foreground">
                                El cadete actual no cuenta con las cuotas del
                                año seleccionado, se recomienda crear dichas
                                cuotas.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter>
                            <AlertDialogCancel
                                disabled={isGenerating}
                                className="bg-background dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                            >
                                Volver
                            </AlertDialogCancel>
                            <AlertDialogAction
                                disabled={isGenerating}
                                onClick={(e) => {
                                    e.preventDefault();
                                    crearCuotasFaltantes();
                                }}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white"
                            >
                                {isGenerating ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="w-4 h-4 animate-spin" />{" "}
                                        Generando cuotas...
                                    </div>
                                ) : (
                                    "Sí, generar cuotas faltantes"
                                )}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CadetePageHeader>
        </>
    );
}
