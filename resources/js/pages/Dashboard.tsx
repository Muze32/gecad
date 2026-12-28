import { Head, router } from "@inertiajs/react";
import {
    Users,
    DollarSign,
    AlertCircle,
    TrendingUp,
    GraduationCap,
    CheckCircle2,
    Calendar,
    Printer,
    RotateCcw,
    Wallet,
} from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectTrigger,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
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
import { useState } from "react";

interface ChartData {
    name: string;
    value: number;
}

interface RecaudacionMensual {
    mes: number;
    total: number;
}

interface Filtros {
    anio: string;
    anio_cursado: string;
    fecha: string;
}

interface Props {
    totalCadetes: number;
    recaudacionTotal: number;
    recaudacionDelDia: number;
    deudaPendiente: number;
    deudaPorAnioCursado: ChartData[];
    cadetesPorEstado: ChartData[];
    cuotasPorEstado: ChartData[];
    recaudacionMensual: RecaudacionMensual[];
    aniosCursado: number[];
    anios: number[];
    filtros: Filtros;
}

// Paleta de colores profesional adaptada a modo claro/oscuro
const PIE_COLORS = ["#10b981", "#ef4444"];

export default function Dashboard({
    totalCadetes,
    recaudacionTotal,
    recaudacionDelDia,
    deudaPendiente,
    deudaPorAnioCursado,
    cadetesPorEstado,
    recaudacionMensual,
    aniosCursado,
    anios,
    filtros,
}: Props) {
    const formatearMoneda = (valor: number) => {
        return new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            minimumFractionDigits: 2,
        }).format(valor);
    };

    const [anio, setAnio] = useState(filtros.anio || "all");
    const [anioCursado, setAnioCursado] = useState(
        filtros.anio_cursado || "all",
    );
    const hoy = new Date().toISOString().slice(0, 10);
    const [fecha, setFecha] = useState(filtros.fecha || hoy);

    const handleAnioChange = (valor: string) => {
        setAnio(valor);
        aplicarFiltros(valor, anioCursado, fecha);
    };

    const handleAnioCursadoChange = (valor: string) => {
        setAnioCursado(valor);
        aplicarFiltros(anio, valor, fecha);
    };

    const handleFechaChange = (valor: string) => {
        setFecha(valor);
        aplicarFiltros(anio, anioCursado, valor);
    };

    const aplicarFiltros = (
        nuevoAnio: string,
        nuevoAnioCursado: string,
        nuevaFecha: string,
    ) => {
        router.get(
            "/dashboard",
            {
                anio: nuevoAnio === "all" ? "" : nuevoAnio,
                anio_cursado:
                    nuevoAnioCursado === "all" ? "" : nuevoAnioCursado,
                fecha: nuevaFecha,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const limpiarFiltros = () => {
        setAnio("all");
        setAnioCursado("all");
        setFecha(hoy);
        aplicarFiltros("all", "all", hoy);
    };

    return (
        <>
            <Head title="Dashboard" />

            <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6 print:bg-white print:p-0">
                <div className="max-w-7xl mx-auto space-y-6">
                    {/* Encabezado */}
                    {/* Encabezado y Filtros */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Panel General
                            </h1>
                            <p className="text-sm text-muted-foreground mt-1">
                                Resumen general del sistema y métricas de
                                gestión de cadetes.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 print:hidden">
                            {/* Select Año Calendario */}
                            <Select
                                value={anio}
                                onValueChange={handleAnioChange}
                            >
                                <SelectTrigger className="w-[160px] bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-indigo-500" />
                                        <SelectValue placeholder="Año" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">
                                        Todos los años
                                    </SelectItem>
                                    {anios.map((a) => (
                                        <SelectItem key={a} value={String(a)}>
                                            Año {a}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Select Año de Cursado */}
                            <Select
                                value={anioCursado}
                                onValueChange={handleAnioCursadoChange}
                            >
                                <SelectTrigger className="w-[185px] bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center gap-2">
                                        <GraduationCap className="w-4 h-4 text-indigo-500" />
                                        <SelectValue placeholder="Año de cursado" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">
                                        Todos los cursos
                                    </SelectItem>
                                    {aniosCursado.map((ac) => (
                                        <SelectItem key={ac} value={String(ac)}>
                                            {ac}° Año de cursado
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Filtro de Fecha */}
                            <input
                                type="date"
                                value={fecha}
                                onChange={(e) =>
                                    handleFechaChange(e.target.value)
                                }
                                className="h-9 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100"
                            />

                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => window.print()}
                                className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 cursor-pointer"
                            >
                                <Printer className="w-4 h-4 mr-2" />
                                Exportar PDF
                            </Button>

                            {/* Botón para resetear filtros si hay alguno activo */}
                            {(anio !== "all" || anioCursado !== "all") && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={limpiarFiltros}
                                    className="text-muted-foreground hover:text-foreground"
                                    title="Limpiar filtros"
                                >
                                    <RotateCcw className="w-4 h-4 mr-1.5" />
                                    Limpiar
                                </Button>
                            )}
                        </div>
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
                        {/* Gráfico de Barras: Deuda pendiente por año */}
                        <Card className="col-span-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
                                    <Wallet className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                                    Deuda Pendiente por Año de Cursado
                                </CardTitle>
                                <CardDescription>
                                    Distribución de la deuda pendiente según el
                                    año de cursado
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-72 w-full">
                                    {deudaPorAnioCursado.length > 0 ? (
                                        <ResponsiveContainer
                                            width="100%"
                                            height="100%"
                                        >
                                            <BarChart
                                                data={deudaPorAnioCursado}
                                                margin={{ left: 25, right: 10 }}
                                            >
                                                <CartesianGrid
                                                    strokeDasharray="3 3"
                                                    vertical={false}
                                                />

                                                <XAxis
                                                    dataKey="name"
                                                    tickLine={false}
                                                    axisLine={false}
                                                />

                                                <YAxis
                                                    width={100}
                                                    tickLine={false}
                                                    axisLine={false}
                                                    tickFormatter={(value) =>
                                                        `$${Number(value).toLocaleString("es-AR")}`
                                                    }
                                                />

                                                <Tooltip
                                                    formatter={(value) => [
                                                        formatearMoneda(
                                                            Number(value),
                                                        ),
                                                        "Deuda pendiente",
                                                    ]}
                                                />

                                                <Bar
                                                    dataKey="value"
                                                    name="Deuda pendiente"
                                                    fill="#f59e0b"
                                                    radius={[6, 6, 0, 0]}
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
                                            No hay deuda pendiente para los
                                            filtros seleccionados.
                                        </div>
                                    )}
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
                                Recaudación Mensual (
                                {anio !== "all"
                                    ? anio
                                    : new Date().getFullYear()}
                                )
                            </CardTitle>

                            <CardDescription>
                                Flujo de ingresos registrados por mes
                            </CardDescription>
                        </CardHeader>

                        <CardContent>
                            {recaudacionMensual.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-8">
                                    No hay registros de recaudación para el año
                                    seleccionado.
                                </p>
                            ) : (
                                <div className="h-[300px] w-full pt-2">
                                    <ResponsiveContainer
                                        width="100%"
                                        height="100%"
                                    >
                                        <BarChart
                                            data={recaudacionMensual}
                                            margin={{
                                                top: 10,
                                                right: 20,
                                                left: 25,
                                                bottom: 0,
                                            }}
                                        >
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                vertical={false}
                                            />

                                            <XAxis
                                                dataKey="mes"
                                                tickLine={false}
                                                axisLine={false}
                                            />

                                            <YAxis
                                                width={100}
                                                tickLine={false}
                                                axisLine={false}
                                                tickFormatter={(value) =>
                                                    `$${Number(value).toLocaleString("es-AR")}`
                                                }
                                            />

                                            <Tooltip
                                                formatter={(value) => [
                                                    formatearMoneda(
                                                        Number(value),
                                                    ),
                                                    "Recaudación",
                                                ]}
                                            />

                                            <Bar
                                                dataKey="total"
                                                name="Recaudación"
                                                fill="#6366f1"
                                                radius={[6, 6, 0, 0]}
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
