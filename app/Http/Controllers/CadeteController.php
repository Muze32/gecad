<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCadeteRequest;
use App\Http\Requests\UpdateCadeteRequest;
use App\Models\Cadete;
use App\Models\EstadoCadete;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class CadeteController extends Controller
{
    public function index()
    {
        $cadetes = Cadete::all();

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

    public function show(string $id)
    {
        //
    }

    public function edit(Cadete $cadete)
    {
        $estadoCadetes = EstadoCadete::all();

        return Inertia::render('cadetes/edit', [
            'cadete' => $cadete,
            'estadoCadetes' => $estadoCadetes,
        ]);
    }

    public function update(UpdateCadeteRequest $request, Cadete $cadete): RedirectResponse
    {
        $validated = $request->validated();

        $cadete->update($validated);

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
