<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCadeteRequest;
use App\Models\Cadete;
use App\Models\EstadoCadete;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Illuminate\Http\Request;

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

    public function store(StoreCadeteRequest $request) 
    {
        //Valida la informacion
        $validated = $request->validated();

        //Crea el cadete
        Cadete::create($validated);

        return redirect()->route('cadetes.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
