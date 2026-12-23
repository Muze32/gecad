import { Head, Link, useForm, router } from "@inertiajs/react";
import { useState, useEffect, type FormEvent } from "react";
import { Loader2, UserPlus } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import CadetePageHeader from "@/components/CadetePageHeader";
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
import { CamposTexto } from "@/components/CamposTexto";
import type { CampoTexto } from "@/types/formularios";
import { CuotasCadeteSection } from "@/components/CuotasCadeteSection";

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

    const camposCadete: CampoTexto[] = [
        { key: "dni", label: "DNI", placeholder: "Ej: 38123456" },
        { key: "apellido", label: "Apellido", placeholder: "Ej: Gomez" },
        { key: "nombre", label: "Nombre", placeholder: "Ej: Juan Manuel" },
        {
            key: "email",
            label: "Correo electrónico",
            type: "email",
            placeholder: "nombre@universidad.edu.ar",
        },
        {
            key: "telefono",
            label: "Teléfono",
            type: "tel",
            placeholder: "Ej: 3871234567",
        },
    ];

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
                useHistoryBack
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
                            <CamposTexto
                                campos={camposCadete}
                                data={data}
                                setData={setData}
                                errors={errors}
                            />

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

                                {/* 3. Situación académica */}
                                <div className="space-y-1.5">
                                    <Label className="text-slate-700 dark:text-slate-300">
                                        Situación académica
                                    </Label>
                                    <Select
                                        value={String(data.estado_id)}
                                        onValueChange={(val) =>
                                            setData("estado_id", Number(val))
                                        }
                                    >
                                        <SelectTrigger className="h-10 w-full bg-background dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                            <SelectValue placeholder="Seleccionar estado" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                            {estadoCadetes.map((estado) => (
                                                <SelectItem
                                                    key={estado.id}
                                                    value={String(estado.id)}
                                                >
                                                    {estado.nombre}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* 4. Situación económica (Calculada por cuotas) */}
                                <div className="space-y-1.5">
                                    <Label className="text-slate-700 dark:text-slate-300">
                                        Situación económica
                                    </Label>
                                    <div className="h-10 px-3 flex items-center rounded-md bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm select-none">
                                        {cadete.situacion_economica ?? "Al día"}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <ObservacionesCard
                        id="edit-cadete-observaciones"
                        value={data.observaciones ?? ""}
                        onChange={(val) => setData("observaciones", val)}
                        error={errors.observaciones}
                        descripcion="Notas internas, acuerdos de pago o aclaraciones sobre el cadete."
                        placeholder="Ej: Solicitud de prórroga en cuota de marzo, ajuste por IPC pendiente..."
                    />

                    <CuotasCadeteSection
                        anioCursado={anioCursado}
                        onAnioChange={setAnioCursado}
                        maxAnio={cadete.anio}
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
