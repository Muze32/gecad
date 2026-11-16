<?php

namespace App\Http\Controllers;

use App\Models\Cadete;
use App\Models\Cuota;
use App\Models\EstadoCadete;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Cantidad total de cadetes
        $totalCadetes = Cadete::where('desactivado', false)->count();

        // 2. Cantidad de cadetes agrupados por estado (Adaptado para gráficos)
        $cadetesPorEstado = EstadoCadete::query()
            ->withCount('cadetes')
            ->get()
            ->map(fn($item) => [
                'name' => $item->nombre,
                'value' => $item->cadetes_count,
            ]);

        // 3. Cantidad de cadetes por año de cursado (Adaptado para gráficos de barras)
        $cadetesPorAnio = Cadete::query()
            ->where('desactivado', false)
            ->select('anio', DB::raw('COUNT(*) as cantidad'))
            ->groupBy('anio')
            ->orderBy('anio')
            ->get()
            ->map(fn($item) => [
                'name' => $item->anio . 'º Año',
                'value' => $item->cantidad,
            ]);

        // 5. Total de cuotas diferentes registradas
        $totalCuotas = Cuota::count();

        // 6. Cantidad de asociaciones entre cadetes y cuotas
        $totalCuotasAsignadas = DB::table('cuota_cadete')->count();

        // 7. Recaudación total
        // Se consideran pagadas las asociaciones que tienen fecha_pago.
        $recaudacionTotal = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->where('cadetes.desactivado', false)
            ->whereNotNull('cuota_cadete.fecha_pago')
            ->sum('cuotas.monto');

        // 8. Deuda pendiente
        // Se consideran pendientes las asociaciones sin fecha_pago.
        $deudaPendiente = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->where('cadetes.desactivado', false)
            ->whereNull('cuota_cadete.fecha_pago')
            ->sum('cuotas.monto');

        // 9. Recaudación mensual del año actual
        $recaudacionMensual = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->where('cadetes.desactivado', false)
            ->whereNotNull('cuota_cadete.fecha_pago')
            ->whereYear('cuota_cadete.fecha_pago', now()->year)
            ->selectRaw('
        MONTH(cuota_cadete.fecha_pago) as mes,
        SUM(cuotas.monto) as total
    ')
            ->groupByRaw('MONTH(cuota_cadete.fecha_pago)')
            ->orderBy('mes')
            ->get();

        // 10. Cuotas asignadas por año de cursado
        $cuotasPorAnio = DB::table('cuota_cadete')
            ->join(
                'cadetes',
                'cuota_cadete.cadete_id',
                '=',
                'cadetes.id'
            )
            ->select(
                'cadetes.anio',
                DB::raw('COUNT(*) as cantidad')
            )
            ->groupBy('cadetes.anio')
            ->orderBy('cadetes.anio')
            ->get();

        return Inertia::render('Dashboard', [
            'totalCadetes' => $totalCadetes,
            'cadetesPorEstado' => $cadetesPorEstado,
            'cadetesPorAnio' => $cadetesPorAnio,
            'totalCuotas' => $totalCuotas,
            'totalCuotasAsignadas' => $totalCuotasAsignadas,
            'recaudacionTotal' => $recaudacionTotal,
            'deudaPendiente' => $deudaPendiente,
            'recaudacionMensual' => $recaudacionMensual,
            'cuotasPorAnio' => $cuotasPorAnio,
        ]);
    }
}
