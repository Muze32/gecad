<?php

namespace App\Http\Controllers;

use App\Http\Requests\IndexDashboardRequest;
use App\Models\Cadete;
use App\Models\Cuota;
use App\Models\EstadoCadete;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Routing\Attributes\Controllers\Middleware;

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
            ->where('desactivado', false)
            ->when(
                $anioCursado,
                fn($query) => $query->where('anio', $anioCursado)
            )
            ->count();

        // 2. Recaudación total
        $recaudacionTotal = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->where('cadetes.desactivado', false)
            ->whereNotNull('cuota_cadete.fecha_pago')
            ->when(
                $anio,
                fn($query) =>
                $query->where('cuotas.anio', $anio)
            )
            ->when(
                $anioCursado,
                fn($query) =>
                $query->where('cuotas.anio_cursado', $anioCursado)
            )
            ->sum('cuotas.monto');

        // 3. Deuda pendiente
        $deudaPendiente = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->where('cadetes.desactivado', false)
            ->whereNull('cuota_cadete.fecha_pago')
            ->when(
                $anio,
                fn($query) =>
                $query->where('cuotas.anio', $anio)
            )
            ->when(
                $anioCursado,
                fn($query) =>
                $query->where('cuotas.anio_cursado', $anioCursado)
            )
            ->sum('cuotas.monto');

        // 4. Cantidad de cadetes por año
        $cadetesPorAnio = Cadete::query()
            ->where('desactivado', false)
            ->when($anioCursado, fn($query) => $query->where('anio', $anioCursado))
            ->select('anio', DB::raw('COUNT(*) as cantidad'))
            ->groupBy('anio')
            ->orderBy('anio')
            ->get()
            ->map(fn($item) => [
                'name' => $item->anio . 'º Año',
                'value' => $item->cantidad,
            ]);

        // 5. Cantidad de cadetes agrupados por estado
        $cadetesPorEstado = EstadoCadete::query()
            ->withCount([
                'cadetes' => function ($query) use ($anioCursado) {
                    $query->where('desactivado', false)
                        ->when($anioCursado, fn($query) => $query->where('anio', $anioCursado));
                }
            ])
            ->get()
            ->map(fn($item) => [
                'name' => $item->nombre,
                'value' => $item->cadetes_count,
            ]);

        // 6. Recaudación mensual
        $recaudacionMensual = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->join('cadetes', 'cuota_cadete.cadete_id', '=', 'cadetes.id')
            ->where('cadetes.desactivado', false)
            ->whereNotNull('cuota_cadete.fecha_pago')
            ->whereYear('cuota_cadete.fecha_pago', now()->year)
            ->when(
                $anio,
                fn($query) =>
                $query->where('cuotas.anio', $anio)
            )
            ->when(
                $anioCursado,
                fn($query) =>
                $query->where('cuotas.anio_cursado', $anioCursado)
            )
            ->selectRaw('
                MONTH(cuota_cadete.fecha_pago) as mes,
                SUM(cuotas.monto) as total
            ')
            ->groupByRaw('MONTH(cuota_cadete.fecha_pago)')
            ->orderBy('mes')
            ->get();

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
            'cadetesPorAnio' => $cadetesPorAnio,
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
