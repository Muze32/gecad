<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Cadete;
use App\Models\EstadoCadete;
use App\Models\Cuota;
use App\Models\EstadoCuota;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Attributes\Controllers\Middleware;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Exports\CadetesExport;
use App\Exports\CadetesPlantillaExport;
use App\Imports\CadetesImport;
use App\Models\Tutor;
use Maatwebsite\Excel\Facades\Excel;
use App\Http\Requests\Cadetes\IndexCadeteRequest;
use App\Http\Requests\Cadetes\ExportCadeteRequest;
use App\Http\Requests\Cadetes\StoreCadeteRequest;
use App\Http\Requests\Cadetes\UpdateCadeteRequest;
use Illuminate\Support\Facades\Auth;

class CadeteController extends Controller
{
    #[Middleware('permission:listar cadetes')]
    public function index(IndexCadeteRequest $request)
    {
        //Obtiene los campos para filtrar los cadetes por nombre y por cuotas
        $validated = $request->validated();

        $cadetes = Cadete::with('estado')
            ->when($validated['soloInactivos'], fn($query) => $query->onlyTrashed())
            ->withExists([
                'cuotasCadete as tiene_vencidas' => fn($q) => $q->whereHas(
                    'estado',
                    fn($e) => $e->where('nombre', 'Vencida')
                ),
            ])
            ->when(
                filled($validated['dni']),
                fn($query) =>
                $query->where('dni', 'like', "{$validated['dni']}%")
            )
            ->when(
                filled($validated['apellido']),
                fn($query) =>
                $query->where('apellido', 'like', "%{$validated['apellido']}%")
            )
            ->when(
                filled($validated['nombre']),
                fn($query) =>
                $query->where('nombre', 'like', "%{$validated['nombre']}%")
            )
            ->when(
                filled($validated['anio']),
                fn($query) =>
                $query->where('anio', $validated['anio'])
            )
            ->when(
                filled($validated['estadoId']),
                fn($query) =>
                $query->where('estado_id', $validated['estadoId'])
            )
            ->when(filled($validated['situacionEconomica']), function ($query) use ($validated) {
                $condicion = fn($cuota) =>
                $cuota->whereHas('estado', fn($e) => $e->where('nombre', 'Vencida'));

                if ($validated['situacionEconomica'] === 'moroso') {
                    $query->whereHas('cuotasCadete', $condicion);
                } else {
                    $query->whereDoesntHave('cuotasCadete', $condicion);
                }
            })
            ->orderBy($validated['orden'], $validated['direccion'])
            ->paginate($validated['porPagina'])
            ->withQueryString();

        $cadetesActivos = Cadete::query()
            ->whereHas('estado', fn ($q) => $q->where('nombre', 'Activo'))
            ->select('id', 'dni', 'apellido', 'nombre', 'anio')
            ->orderBy('anio')
            ->orderBy('apellido')
            ->orderBy('nombre')
            ->get();

        return Inertia::render('Cadetes/Index', [
            'cadetes' => $cadetes,
            'estados' => EstadoCadete::all(),
            'cadetesActivos' => $cadetesActivos,
            'filtros' => [
                'dni' => $validated['dni'],
                'apellido' => $validated['apellido'],
                'nombre' => $validated['nombre'],
                'anio' => $validated['anio'],
                'estadoId' => $validated['estadoId'],
                'situacionEconomica' => $validated['situacionEconomica'],
                'soloInactivos' => $validated['soloInactivos'],
                'orden' => $validated['orden'],
                'direccion' => $validated['direccion'],
                'porPagina' => $validated['porPagina'],
            ],
        ]);
    }

    #[Middleware('permission:crear cadetes')]
    public function create()
    {
        $tutores = Tutor::query()->select('id', 'apellido', 'nombre')->get();
        $cuotasAgrupadas = Cuota::where('anio', now()->year)
            ->orderBy('anio_cursado')
            ->orderBy('mes')
            ->get()
            ->groupBy('anio_cursado');

        return Inertia::render('Cadetes/Create', [
            'estadoCadetes' => EstadoCadete::all(),
            'estadoCuotas' => EstadoCuota::all(),
            'cuotasAgrupadas' => $cuotasAgrupadas,
            'tutores' => $tutores,
        ]);
    }

    #[Middleware('permission:crear cadetes')]
    public function store(StoreCadeteRequest $request): RedirectResponse
    {
        //Valida la informacion
        $validated = $request->validated();

        //Crea el cadete con la informacion validada
        $nuevoCadete = $this->createCadete($validated);

        //Actualiza las cuotas del cadete
        $this->updateCuotasCadete($nuevoCadete, $validated['cuotas']);

        return redirect()
            ->route('cadetes.index')
            ->with('success', 'Cadete creado correctamente');
    }

    #[Middleware('permission:editar cadetes')]
    public function generate(Request $request, Cadete $cadete): RedirectResponse
    {
        $anio_cursado = (int) $request->input('anio_cursado', $cadete->anio);

        if (!in_array($anio_cursado, [1, 2, 3], true)) {
            $anio_cursado = $cadete->anio;
        }

        $idPendiente = EstadoCuota::where('nombre', 'Pendiente')->value('id');

        $cuotas = Cuota::query()
            ->where('anio', now()->year)
            ->where('anio_cursado', $anio_cursado)
            ->orderBy('mes')
            ->get();


        foreach ($cuotas as $cuota) {
            $cadete->cuotas()->syncWithoutDetaching([
                $cuota->id => [
                    'estado_id' => $idPendiente,
                    'monto' => $cuota->monto,
                ]
            ]);
        }

        return redirect()->back()
            ->with('success', 'Cuotas generadas correctamente');
    }

    #[Middleware('permission:ver cadetes')]
    public function show(Request $request, int $id)
    {
        $cadete = Cadete::withTrashed()->findOrFail($id);        
        $anio_cursado = (int) $request->input('anio_cursado', $cadete->anio);

        if (!in_array($anio_cursado, [1, 2, 3], true)) {
            $anio_cursado = $cadete->anio;
        }

        $this->loadCadeteRelations($cadete);

        $cuotasCadeteAgrupadas = $cadete->cuotasCadete
            ->groupBy(fn($registro) => $registro->cuota->anio_cursado);

        return Inertia::render('Cadetes/Show', [
            'cadete' => $cadete,
            'anio_cursado' => $anio_cursado,
            'cuotasCadeteAgrupadas' => $cuotasCadeteAgrupadas,
        ]);
    }

    #[Middleware('permission:editar cadetes')]
    public function edit(Request $request, Cadete $cadete)
    {
        $anio_cursado = (int) $request->input('anio_cursado', $cadete->anio);

        if (!in_array($anio_cursado, [1, 2, 3], true)) {
            $anio_cursado = $cadete->anio;
        }

        $this->loadCadeteRelations($cadete);

        $cuotasCadeteAgrupadas = $cadete->cuotasCadete
            ->sortBy(fn($registro) => $registro->cuota->mes)
            ->groupBy(fn($registro) => $registro->cuota->anio_cursado);

        $tutores = Tutor::query()->select('id', 'apellido', 'nombre')->get();

        return Inertia::render('Cadetes/Edit', [
            'cadete' => $cadete,
            'anio_cursado' => $anio_cursado,
            'estadoCuotas' => EstadoCuota::all(),
            'estadoCadetes' => EstadoCadete::all(),
            'tutores' => $tutores,
            'cuotasCadeteAgrupadas' => $cuotasCadeteAgrupadas,
        ]);
    }

    private function updateCadete(Cadete $cadete, array $validated)
    {
        $cadete->update([
            'dni' => $validated['dni'],
            'apellido' => $validated['apellido'],
            'nombre' => $validated['nombre'],
            'email' => $validated['email'],
            'telefono' => $validated['telefono'],
            'direccion_cursado' => $validated['direccion_cursado'],
            'direccion_real' => $validated['direccion_real'],
            'anio' => $validated['anio'],
            'observaciones' => $validated['observaciones'] ?? null,
            'estado_id' => $validated['estado_id'],
            'tutor_id' => $validated['tutor_id'],
        ]);
    }

    #[Middleware('permission:editar cadetes')]
    public function update(UpdateCadeteRequest $request, Cadete $cadete): RedirectResponse
    {
        $validated = $request->validated();

        //Actualiza el cadete con los datos validados
        $this->updateCadete($cadete, $validated);

        //Actualiza las cuotas del cadete
        $this->updateCuotasCadete($cadete, $validated['cuotas']);

        return redirect()
            ->route('cadetes.index')
            ->with('success', 'Cadete actualizado correctamente');
    }


    #[Middleware('permission:eliminar cadetes')]
    public function destroy(Cadete $cadete): RedirectResponse
    {
        //Eliminacion logica
        $cadete->delete();

        return redirect()
            ->route('cadetes.index')
            ->with('success', 'Cadete dado de baja correctamente');
    }

    #[Middleware('permission:eliminar cadetes')]
    public function restore(Cadete $cadete): RedirectResponse
    {
        $cadete->restore();

        return redirect()
            ->back()
            ->with('success', 'Cadete habilitado correctamente');
    }

    #[Middleware('permission:eliminar cadetes')]
    public function forceDelete(Cadete $cadete): RedirectResponse
    {
        if ($cadete->cuotasCadete()->exists()) {
            return redirect()
                ->back()
                ->with(
                    'error',
                    'No se puede eliminar este cadete porque tiene cuotas asociadas. Para conservar su historial contable, podés darlo de baja.'
                );
        }

        //Eliminacion fisica
        $cadete->forceDelete();

        return redirect()
            ->back()
            ->with('success', 'Cadete eliminado definitivamente.');
    }

    #[Middleware('permission:descargar reportes')]
    public function ficha(Cadete $cadete)
    {
        $this->loadCadeteRelations($cadete);

        $cuotasCadeteAgrupadas = $cadete->cuotasCadete
            ->groupBy(fn($registro) => $registro->cuota->anio_cursado)
            ->sortKeys();

        $pdf = Pdf::loadView('cadetes.ficha', [
            'cadete' => $cadete,
            'cuotasCadeteAgrupadas' => $cuotasCadeteAgrupadas,
        ]);

        return $pdf->download('ficha-' . $cadete->id . '.pdf');
    }

    #[Middleware('permission:crear cadetes')]
    public function plantilla()
    {
        return Excel::download(
            new CadetesPlantillaExport(),
            'plantilla_cadetes.xlsx'
        );
    }

    #[Middleware('permission:crear cadetes')]
    public function import(Request $request): RedirectResponse
    {
        $request->validate([
            'archivo' => ['required', 'file', 'mimes:xlsx,xls,csv', 'max:5120'],
        ]);

        $import = new CadetesImport();
        Excel::import($import, $request->file('archivo'));

        $failures = $import->failures();
        $importados = $import->getImportadosCount();

        if ($failures->isNotEmpty()) {
            $errores = $failures->map(function ($failure) {
                return "Fila {$failure->row()}: " . implode(', ', $failure->errors());
            })->all();

            return redirect()
                ->route('cadetes.index')
                ->with('warning', "Se importaron {$importados} cadetes, pero {$failures->count()} filas fallaron.")
                ->withErrors(['archivo' => $errores]);
        }

        return redirect()
            ->route('cadetes.index')
            ->with('success', "Se importaron {$importados} cadetes correctamente.");
    }

    #[Middleware('permission:editar cadetes')]
    public function promover(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'cadete_ids' => ['required', 'array', 'min:1'],
            'cadete_ids.*' => ['integer', 'exists:cadetes,id'],
        ]);

        $cadeteIds = $validated['cadete_ids'];
        $idActivo = EstadoCadete::where('nombre', 'Activo')->value('id');
        $idGraduado = EstadoCadete::where('nombre', 'Graduado')->value('id');

        if (! $idActivo || ! $idGraduado) {
            return redirect()->back()->with(
                'error',
                'No se encontraron los estados académicos Activo o Graduado.'
            );
        }

        $idPendiente = EstadoCuota::where('nombre', 'Pendiente')->value('id');
        $cuotasPorAnio = $idPendiente
            ? Cuota::where('anio', now()->year)
                ->whereIn('anio_cursado', [2, 3])
                ->get()
                ->groupBy('anio_cursado')
            : collect();

        $graduados = 0;
        $promovidos = 0;

        DB::transaction(function () use (
            $cadeteIds,
            $idActivo,
            $idGraduado,
            $idPendiente,
            $cuotasPorAnio,
            &$graduados,
            &$promovidos
        ) {
            $graduados = Cadete::whereIn('id', $cadeteIds)
                ->where('estado_id', $idActivo)
                ->where('anio', 3)
                ->update(['estado_id' => $idGraduado]);

            $cadetesAPromover = Cadete::whereIn('id', $cadeteIds)
                ->where('estado_id', $idActivo)
                ->whereIn('anio', [1, 2])
                ->orderByDesc('anio')
                ->get();

            foreach ($cadetesAPromover as $cadete) {
                $nuevoAnio = $cadete->anio + 1;
                $cadete->update(['anio' => $nuevoAnio]);
                $promovidos++;

                $cuotasNuevas = $cuotasPorAnio->get($nuevoAnio, collect());
                if ($idPendiente && $cuotasNuevas->isNotEmpty()) {
                    $attachData = $cuotasNuevas->mapWithKeys(fn (Cuota $cuota) => [
                        $cuota->id => [
                            'estado_id' => $idPendiente,
                            'monto' => $cuota->monto,
                        ],
                    ])->all();

                    $cadete->cuotas()->syncWithoutDetaching($attachData);
                }
            }
        });

        return redirect()
            ->back()
            ->with('success', "Promoción realizada: {$promovidos} cadetes promovidos y {$graduados} graduados.");
    }

    #[Middleware('permission:descargar reportes')]
    public function export(ExportCadeteRequest $request)
    {
        $validated = $request->validated();

        return Excel::download(
            new CadetesExport($validated),
            'reporte_cadetes.xlsx'
        );
    }

    private function updateCuotasCadete(Cadete $cadete, array $registrosValidados): void
    {
        // Obtener las relaciones actuales del cadete
        $cuotasActuales = $cadete->cuotas()
            ->get()
            ->keyBy('id');

        // Obtener los nombres de los estados
        $estados = EstadoCuota::pluck('nombre', 'id');

        $cambios = [];
        $cuotas = collect($registrosValidados)
            ->mapWithKeys(function ($registro) use ($cuotasActuales, $estados, &$cambios) {

                $cuotaActual = $cuotasActuales->get($registro['id']);

                $nuevoEstadoId = $registro['estado_id'];
                $nuevoEstadoNombre = $estados[$nuevoEstadoId];

                $estadoAnteriorNombre = $cuotaActual
                    ? $estados[$cuotaActual->pivot->estado_id]
                    : null;

                if ($estadoAnteriorNombre !== $nuevoEstadoNombre) {
                    $label = $cuotaActual
                        ? "Mes {$cuotaActual->mes}/{$cuotaActual->anio}"
                        : "Cuota #{$registro['id']}";
                    $cambios[] = $estadoAnteriorNombre
                        ? "{$label}: {$estadoAnteriorNombre} → {$nuevoEstadoNombre}"
                        : "{$label}: {$nuevoEstadoNombre}";
                }

                // Determinar la fecha de pago
                if ($nuevoEstadoNombre === 'Pagada') {
                    if ($estadoAnteriorNombre === 'Pagada') {
                        // Si ya estaba pagada, conservar la fecha anterior
                        $fechaPago = $cuotaActual->pivot->fecha_pago;
                    } else {
                        // Si acaba de pasar a pagada, asignar la fecha actual
                        $fechaPago = now()->toDateString();
                    }
                } else {
                    // Si no está pagada, no debe tener fecha de pago
                    $fechaPago = null;
                }

                $datos = ['estado_id' => $nuevoEstadoId, 'fecha_pago' => $fechaPago];

                if (! $cuotaActual) {
                    $datos['monto'] = Cuota::whereKey($registro['id'])->value('monto');
                }

                return [$registro['id'] => $datos];
            })
            ->all();

        $cadete->cuotas()->sync($cuotas);

        if (! empty($cambios)) {
            activity('contable')
                ->performedOn($cadete)
                ->causedBy(Auth::user())
                ->withProperties([
                    'attributes' => [
                        'cuotas' => implode(' | ', $cambios),
                    ],
                ])
                ->event('updated')
                ->log('Actualización de cuotas');
        }
    }
    private function createCadete(array $validated): Cadete
    {
        return Cadete::create([
            'dni' => $validated['dni'],
            'apellido' => $validated['apellido'],
            'nombre' => $validated['nombre'],
            'email' => $validated['email'],
            'telefono' => $validated['telefono'],
            'direccion_cursado' => $validated['direccion_cursado'],
            'direccion_real' => $validated['direccion_real'],
            'anio' => $validated['anio'],
            'observaciones' => $validated['observaciones'] ?? null,
            'estado_id' => $validated['estado_id'],
            'tutor_id' => $validated['tutor_id'],
        ]);
    }

    private function loadCadeteRelations(Cadete $cadete): void
    {
        $cadete->load([
            'cuotasCadete' => function ($query) {
                $query->orderBy(
                    Cuota::select('anio')
                        ->whereColumn('cuotas.id', 'cuota_cadete.cuota_id')
                )->orderBy(
                    Cuota::select('mes')
                        ->whereColumn('cuotas.id', 'cuota_cadete.cuota_id')
                );
            },
            'cuotasCadete.cuota',
            'cuotasCadete.estado',
            'estado',
            'tutor',
        ]);
    }
}
