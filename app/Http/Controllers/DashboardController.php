<?php

namespace App\Http\Controllers;

use App\Http\Requests\IndexDashboardRequest;
use App\Models\Cadete;
use App\Models\Cuota;
use Illuminate\Routing\Attributes\Controllers\Middleware;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    #[Middleware('permission:ver dashboard')]
    public function index(IndexDashboardRequest $request)
    {
        $validated = $request->validated();

        $anio = $validated['anio'] ?? null;
        $anioCursado = $validated['anio_cursado'] ?? null;

        // 1. Cantidad total de cadetes
        $totalCadetes = Cadete::query()
            ->when(
                $anioCursado,
                fn($query) => $query->where('anio', $anioCursado)
            )
            ->count();

        // 2. Recaudación total
        $recaudacionTotal = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->whereNull('cadetes.deleted_at')
            ->whereNotNull('cuota_cadete.fecha_pago')
            ->when(
                $anio,
                fn($query) => $query->whereYear('cuota_cadete.fecha_pago', $anio)
            )
            ->when(
                $anioCursado,
                fn($query) => $query->where('cuotas.anio_cursado', $anioCursado)
            )
            ->sum('cuota_cadete.monto');

        // 3. Deuda pendiente
        $deudaPendiente = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->whereNull('cadetes.deleted_at')
            ->whereNull('cuota_cadete.fecha_pago')
            ->when(
                $anio,
                fn($query) => $query->where('cuotas.anio', $anio)
            )
            ->when(
                $anioCursado,
                fn($query) => $query->where('cuotas.anio_cursado', $anioCursado)
            )
            ->sum('cuota_cadete.monto');

        // 4. Deuda pendiente por año de cursado
        $deudaPorAnioCursado = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->whereNull('cadetes.deleted_at')
            ->whereNull('cuota_cadete.fecha_pago')
            ->when(
                $anio,
                fn($query) => $query->where('cuotas.anio', $anio)
            )
            ->when(
                $anioCursado,
                fn($query) => $query->where('cuotas.anio_cursado', $anioCursado)
            )
            ->select('cuotas.anio_cursado')
            ->selectRaw('SUM(cuota_cadete.monto) as deuda')
            ->groupBy('cuotas.anio_cursado')
            ->orderBy('cuotas.anio_cursado')
            ->get()
            ->map(fn($item) => [
                'name' => $item->anio_cursado . 'º Año',
                'value' => (float) $item->deuda,
            ]);

        // 5. Situación económica de los cadetes

        $cadetesActivos = Cadete::query()
            ->whereHas('estado', function ($query) {
                $query->where('nombre', 'Activo');
            })
            ->when(
                $anioCursado,
                fn($query) => $query->where('anio', $anioCursado)
            );

        $totalActivos = (clone $cadetesActivos)->count();

        $morosos = (clone $cadetesActivos)
            ->whereHas('cuotasCadete', function ($query) use ($anio) {
                $query->whereNull('cuota_cadete.fecha_pago')
                    ->whereHas('cuota', function ($query) use ($anio) {
                        $query->whereDate('fecha_vencimiento', '<', today())
                            ->when(
                                $anio,
                                fn($query) => $query->where('anio', $anio)
                            );
                    });
            })
            ->count();

        $alDia = $totalActivos - $morosos;

        $cadetesPorEstado = collect([
            [
                'name' => 'Al día',
                'value' => $alDia,
            ],
            [
                'name' => 'Morosos',
                'value' => $morosos,
            ],
        ]);

        // 6. Recaudación mensual
        $expresionMes = DB::connection()->getDriverName() === 'sqlite'
            ? "strftime('%m', cuota_cadete.fecha_pago)"
            : 'MONTH(cuota_cadete.fecha_pago)';

        $recaudacionMensual = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->whereNull('cadetes.deleted_at')
            ->whereNotNull('cuota_cadete.fecha_pago')
            ->whereYear('cuota_cadete.fecha_pago', $anio ?? now()->year)
            ->when(
                $anioCursado,
                fn($query) => $query->where('cuotas.anio_cursado', $anioCursado)
            )
            ->selectRaw("
                {$expresionMes} as mes,
                SUM(cuota_cadete.monto) as total
            ")
            ->groupByRaw($expresionMes)
            ->orderBy('mes')
            ->get();

        $meses = [
            1 => 'Ene',
            2 => 'Feb',
            3 => 'Mar',
            4 => 'Abr',
            5 => 'May',
            6 => 'Jun',
            7 => 'Jul',
            8 => 'Ago',
            9 => 'Sep',
            10 => 'Oct',
            11 => 'Nov',
            12 => 'Dic',
        ];

        $recaudacionMensual = $recaudacionMensual->map(fn($item) => [
            'mes' => $meses[$item->mes],
            'total' => (float) $item->total,
        ]);

        // 7. Años de cursado disponibles para el selector
        $aniosCursado = Cuota::query()
            ->select('anio_cursado')
            ->distinct()
            ->orderByDesc('anio_cursado')
            ->pluck('anio_cursado');

        $anios = Cuota::query()
            ->select('anio')
            ->distinct()
            ->orderByDesc('anio')
            ->pluck('anio');

        return Inertia::render('Dashboard', [
            'totalCadetes' => $totalCadetes,
            'recaudacionTotal' => $recaudacionTotal,
            'deudaPendiente' => $deudaPendiente,
            'deudaPorAnioCursado' => $deudaPorAnioCursado,
            'cadetesPorEstado' => $cadetesPorEstado,
            'recaudacionMensual' => $recaudacionMensual,
            'aniosCursado' => $aniosCursado,
            'anios' => $anios,
            'filtros' => [
                'anio' => $anio,
                'anio_cursado' => $anioCursado,
            ],
        ]);
    }
}
