<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCadeteRequest;
use App\Http\Requests\UpdateCadeteRequest;
use App\Models\Cadete;
use App\Models\EstadoCadete;
use App\Models\Cuota;
use App\Models\EstadoCuota;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class CadeteController extends Controller
{
    public function index()
    {
        $cadetes = Cadete::with('cuotas')->get();

        return Inertia::render('cadetes/index', [
            'cadetes' => $cadetes,
        ]);
    }

    public function create()
    {
        $estadoCadetes = EstadoCadete::all();

        return Inertia::render('cadetes/create', [
            'estadoCadetes' => $estadoCadetes,
        ]);
    }

    public function store(StoreCadeteRequest $request): RedirectResponse
    {
        //Valida la informacion
        $validated = $request->validated();

        //Crea el cadete
        Cadete::create($validated);

        return redirect()
            ->route('cadetes.index')
            ->with('success', 'Cadete creado correctamente');
    }

    public function show(Cadete $cadete)
    {
        $cadete->load('cuotas');
        $estado = $cadete->estado->nombre;

        return Inertia::render('cadetes/show', [
            'cadete' => $cadete,
            'estado' => $estado,
        ]);
    }

    public function edit(Cadete $cadete)
    {
        $cadete->load('cuotas');

        return Inertia::render('cadetes/edit', [
            'cadete' => $cadete,
            'estadoCadetes' => EstadoCadete::all(),
            'cuotas' => Cuota::all(),
            'estadoCuotas' => EstadoCuota::all(),
        ]);
    }

    public function update(UpdateCadeteRequest $request, Cadete $cadete): RedirectResponse
    {
        $validated = $request->validated();

        $cadete->update([
            'dni' => $validated['dni'],
            'apellido' => $validated['apellido'],
            'nombre' => $validated['nombre'],
            'email' => $validated['email'],
            'email_tutor' => $validated['email_tutor'],
            'telefono' => $validated['telefono'],
            'anio' => $validated['anio'],
            'estado_id' => $validated['estado_id'],
        ]);

        //Convierte cuotas en un array medieante el cual sync pueda trabajar
        $cuotas = collect($validated['cuotas'] ?? [])
            ->mapWithKeys(fn($cuota) => [
                $cuota['id'] => ['estado_id' => $cuota['estado_id']],
            ])
            ->all();

        $cadete->cuotas()->sync($cuotas);

        return redirect()
            ->route('cadetes.index')
            ->with('success', 'Cadete actualizado correctamente');
    }

    public function destroy(Cadete $cadete): RedirectResponse
    {
        $cadete->delete();

        return redirect()
            ->route('cadetes.index')
            ->with('success', 'Cadete eliminado correctamente');
    }
}
