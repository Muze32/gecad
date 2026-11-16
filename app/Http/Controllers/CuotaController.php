<?php

namespace App\Http\Controllers;

use App\Models\Cuota;
use App\Models\Cadete;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Attributes\Controllers\Middleware;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Http\Requests\Cuotas\IndexCuotaRequest;
use App\Http\Requests\Cuotas\StoreCuotaRequest;
use App\Http\Requests\Cuotas\UpdateCuotaRequest;


class CuotaController extends Controller
{
    #[Middleware('permission:listar cuotas')]
    public function index(IndexCuotaRequest $request)
    {
        //Obtiene los campos para filtrar los cuotas por nombre y por cuotas
        $validated = $request->validated();
        $minAnio = Cuota::min('anio');
        $maxAnio = Cuota::max('anio');

        $cuotas = Cuota::query()
            ->where('desactivado', $validated['desactivados'])
            ->when($request->filled('mes'), function ($query) use ($validated) {
                $query->where('mes', $validated['mes']);
            })
            ->when($request->filled('anio'), function ($query) use ($validated) {
                $query->where('anio', $validated['anio']);
            })
            ->when($request->filled('anio_cursado'), function ($query) use ($validated) {
                $query->where('anio_cursado', $validated['anio_cursado']);
            })
            ->orderBy($validated['orden'], $validated['direccion'])
            ->paginate($validated['porPagina'])
            ->withQueryString();

        return Inertia::render('Cuotas/Index', [
            'cuotas' => $cuotas,
            'minAnio' => $minAnio,
            'maxAnio' => $maxAnio,
            'filtros' => [
                'mes' => $validated['mes'],
                'anio' => $validated['anio'],
                'anio_cursado' => $validated['anio_cursado'],
                'orden' => $validated['orden'],
                'direccion' => $validated['direccion'],
                'porPagina' => $validated['porPagina'],
            ],
        ]);
    }

    #[Middleware('permission:crear cuotas')]
    public function create()
    {
        return Inertia::render('Cuotas/Create');
    }

    #[Middleware('permission:crear cuotas')]
    public function store(StoreCuotaRequest $request): RedirectResponse
    {
        //Valida la informacion
        $validated = $request->validated();

        //Crea el Cuota con la informacion validada
        $this->createCuota($validated);

        return redirect()
            ->route('cuotas.index')
            ->with('success', 'Cuota creado correctamente');
    }

    #[Middleware('permission:ver cuotas')]
    public function show(Cuota $cuota)
    {
        return Inertia::render('Cuotas/Show', [
            'cuota' => $cuota,
        ]);
    }

    #[Middleware('permission:editar cuotas')]
    public function edit(Cuota $cuota)
    {
        return Inertia::render('Cuotas/Edit', [
            'cuota' => $cuota,
        ]);
    }

    #[Middleware('permission:editar cuotas')]
    public function update(UpdateCuotaRequest $request, Cuota $cuota): RedirectResponse
    {
        $validated = $request->validated();

        //Actualiza el Cuota con los datos validados
        $this->updateCuota($cuota, $validated);

        return redirect()
            ->route('cuotas.index')
            ->with('success', 'Cuota actualizado correctamente');
    }

    #[Middleware('permission:eliminar cuotas')]
    public function destroy(Cuota $cuota): RedirectResponse
    {
        //$cuota->delete();

        //Eliminacion logica
        $cuota->update(['desactivado' => true]);

        return redirect()
            ->route('cuotas.index')
            ->with('success', 'Cuota eliminado correctamente');
    }

    private function createCuota(array $validated): void
    {
        Cuota::create([
            'monto' => $validated['monto'],
            'mes' => $validated['mes'],
            'anio' => $validated['anio'],
            'anio_cursado' => $validated['anio_cursado'],
            'fecha_vencimiento' => $validated['fecha_vencimiento'],
        ]);
    }

    private function updateCuota(Cuota $cuota, array $validated)
    {
        $cuota->update([
            'monto' => $validated['monto'],
            'mes' => $validated['mes'],
            'anio' => $validated['anio'],
            'anio_cursado' => $validated['anio_cursado'],
            'fecha_vencimiento' => $validated['fecha_vencimiento'],
        ]);
    }
}
