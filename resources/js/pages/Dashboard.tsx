import { Head } from "@inertiajs/react";
import {
    Users,
    DollarSign,
    AlertCircle,
    FileText,
    TrendingUp,
    GraduationCap,
    CheckCircle2,
} from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

// Componentes de Recharts
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";

interface ChartData {
    name: string;
    value: number;
}

interface RecaudacionMensual {
    mes: number;
    total: number;
}

interface Props {
    totalCadetes: number;
    cadetesPorEstado: ChartData[];
    cadetesPorAnio: ChartData[];
    cuotasPorEstado: ChartData[];
    totalCuotas: number;
    totalCuotasAsignadas: number;
    recaudacionTotal: number;
    deudaPendiente: number;
    recaudacionMensual: RecaudacionMensual[];
}

// Paleta de colores profesional adaptada a modo claro/oscuro
const PIE_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6"];
const MESES = [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
];

export default function Dashboard({
    totalCadetes,
    cadetesPorEstado,
    cadetesPorAnio,
    recaudacionTotal,
    deudaPendiente,
    recaudacionMensual,
}: Props) {
    const formatearMoneda = (valor: number) => {
        return new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            minimumFractionDigits: 2,
        }).format(valor);
    };

    return (
        <>
            <Head title="Dashboard" />

            <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
                <div className="max-w-7xl mx-auto space-y-6">
                    {/* Encabezado */}
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Panel General
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Resumen general del sistema y métricas de gestión de
                            cadetes.
                        </p>
                    </div>

                    {/* TARJETAS KPI PRINCIPALES */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    Total de Cadetes
                                </CardTitle>
                                <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {totalCadetes}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Registrados en el sistema
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    Recaudación Total
                                </CardTitle>
                                <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {formatearMoneda(recaudacionTotal)}
                                </div>
                                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1 font-medium">
                                    <CheckCircle2 className="w-3 h-3" /> Pagos
                                    confirmados
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    Deuda Pendiente
                                </CardTitle>
                                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {formatearMoneda(deudaPendiente)}
                                </div>
                                <p className="text-xs text-red-600 dark:text-red-400 mt-1 flex items-center gap-1 font-medium">
                                    <AlertCircle className="w-3 h-3" /> Cuotas
                                    sin abonar
                                </p>
                            </CardContent>
                        </Card>

                    </div>

                    {/* SECCIÓN DE GRÁFICOS (BARRAS + TORTA) */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                        {/* Gráfico de Barras: Cadetes por Año */}
                        <Card className="col-span-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
                                    <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                    Cadetes por Año de Cursado
                                </CardTitle>
                                <CardDescription>
                                    Distribución de estudiantes por nivel
                                    académico
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-72 w-full">
                                    <ResponsiveContainer
                                        width="100%"
                                        height="100%"
                                    >
                                        <BarChart
                                            data={cadetesPorAnio}
                                            margin={{
                                                top: 10,
                                                right: 10,
                                                left: -20,
                                                bottom: 0,
                                            }}
                                        >
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="#334155"
                                                opacity={0.3}
                                            />
                                            <XAxis
                                                dataKey="name"
                                                stroke="#64748b"
                                                fontSize={12}
                                            />
                                            <YAxis
                                                stroke="#64748b"
                                                fontSize={12}
                                                allowDecimals={false}
                                            />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "#0f172a",
                                                    borderColor: "#334155",
                                                    borderRadius: "8px",
                                                    color: "#f8fafc",
                                                }}
                                                labelStyle={{
                                                    color: "#f8fafc",
                                                    fontWeight: 600,
                                                }}
                                            />
                                            <Bar
                                                dataKey="value"
                                                fill="#3b82f6"
                                                radius={[4, 4, 0, 0]}
                                                name="Cadetes"
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Gráfico de Torta / Donut: Estado de Cadetes */}
                        <Card className="col-span-3 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
                                    <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                    Estado de Cadetes
                                </CardTitle>
                                <CardDescription>
                                    Proporción del alumnado por estado
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-72 w-full">
                                    <ResponsiveContainer
                                        width="100%"
                                        height="100%"
                                    >
                                        <PieChart>
                                            <Pie
                                                data={cadetesPorEstado}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={55}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {cadetesPorEstado.map(
                                                    (_, index) => (
                                                        <Cell
                                                            key={`cell-${index}`}
                                                            fill={
                                                                PIE_COLORS[
                                                                    index %
                                                                        PIE_COLORS.length
                                                                ]
                                                            }
                                                        />
                                                    ),
                                                )}
                                            </Pie>
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "#0f172a",
                                                    borderColor: "#334155",
                                                    borderRadius: "8px",
                                                }}
                                                itemStyle={{ color: "#f8fafc" }}
                                            />
                                            <Legend
                                                verticalAlign="bottom"
                                                height={36}
                                                iconType="circle"
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* RECAUDACIÓN MENSUAL */}
                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
                                <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                Recaudación Mensual ({new Date().getFullYear()})
                            </CardTitle>
                            <CardDescription>
                                Flujo de ingresos registrados por mes
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {recaudacionMensual.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-8">
                                    No hay registros de recaudación para el año
                                    actual.
                                </p>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 pt-2">
                                    {recaudacionMensual.map((item) => (
                                        <div
                                            key={item.mes}
                                            className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center"
                                        >
                                            <span className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                                {MESES[item.mes - 1]}
                                            </span>
                                            <span className="block text-lg font-bold text-slate-900 dark:text-white mt-1">
                                                {formatearMoneda(item.total)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
