<?php

namespace App\Http\Controllers;

use App\Exports\TutoresPlantillaExport;
use App\Http\Requests\Tutores\IndexTutorRequest;
use App\Http\Requests\Tutores\StoreTutorRequest;
use App\Http\Requests\Tutores\UpdateTutorRequest;
use App\Imports\TutoresImport;
use App\Models\Cadete;
use App\Models\Tutor;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Attributes\Controllers\Middleware;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class TutorController extends Controller
{
    #[Middleware('permission:listar tutores')]
    public function index(IndexTutorRequest $request)
    {
        // Obtiene los campos para filtrar los tutores por nombre y por cuotas
        $validated = $request->validated();

        $tutores = Tutor::query()
            ->when($validated['desactivados'], function ($query) {
                $query->onlyTrashed();
            })
            ->when($validated['dni'] !== '', function ($query) use ($validated) {
                $query->where('dni', 'like', "{$validated['dni']}%");
            })
            ->when($validated['apellido'] !== '', function ($query) use ($validated) {
                $query->where('apellido', 'like', "%{$validated['apellido']}%");
            })
            ->when($validated['nombre'] !== '', function ($query) use ($validated) {
                $query->where('nombre', 'like', "%{$validated['nombre']}%");
            })
            ->orderBy($validated['orden'], $validated['direccion'])
            ->paginate($validated['porPagina'])
            ->withQueryString();

        return Inertia::render('Tutores/Index', [
            'tutores' => $tutores,
            'filtros' => [
                'dni' => $validated['dni'],
                'apellido' => $validated['apellido'],
                'nombre' => $validated['nombre'],
                'desactivados' => $validated['desactivados'],
                'orden' => $validated['orden'],
                'direccion' => $validated['direccion'],
                'porPagina' => $validated['porPagina'],
            ],
        ]);
    }

    #[Middleware('permission:crear tutores')]
    public function create()
    {
        $cadetes = Cadete::query()->select('id', 'apellido', 'nombre')->get();

        return Inertia::render('Tutores/Create', [
            'cadetes' => $cadetes,
        ]);
    }

    #[Middleware('permission:crear tutores')]
    public function store(StoreTutorRequest $request): RedirectResponse
    {
        // Valida la informacion
        $validated = $request->validated();

        // Crea el Tutor con la informacion validada
        $this->createTutor($validated);

        return redirect()
            ->route('tutores.index')
            ->with('success', 'Tutor creado correctamente');
    }

    #[Middleware('permission:ver tutores')]
    public function show(Tutor $tutore)
    {
        $tutore->load('cadetes:id,tutor_id,apellido,nombre,dni,anio');

        return Inertia::render('Tutores/Show', [
            'tutor' => $tutore,
        ]);
    }

    #[Middleware('permission:editar tutores')]
    public function edit(Tutor $tutore)
    {
        $tutore->load('cadetes:id,tutor_id');

        $cadetes = Cadete::query()
            ->select('id', 'dni', 'apellido', 'nombre', 'anio')
            ->orderBy('apellido')
            ->orderBy('nombre')
            ->get();

        return Inertia::render('Tutores/Edit', [
            'tutor' => $tutore,
            'cadetes' => $cadetes,
        ]);
    }

    #[Middleware('permission:editar tutores')]
    public function update(UpdateTutorRequest $request, Tutor $tutore): RedirectResponse
    {
        $validated = $request->validated();

        // Actualiza el Tutor con los datos validados
        $this->updateTutor($tutore, $validated);

        if (array_key_exists('cadete_ids', $validated)) {
            $cadeteIds = $validated['cadete_ids'] ?? [];

            Cadete::where('tutor_id', $tutore->id)
                ->whereNotIn('id', $cadeteIds)
                ->update(['tutor_id' => null]);

            if (! empty($cadeteIds)) {
                Cadete::whereIn('id', $cadeteIds)
                    ->update(['tutor_id' => $tutore->id]);
            }
        }

        return redirect()
            ->route('tutores.index')
            ->with('success', 'Tutor actualizado correctamente');
    }

    #[Middleware('permission:eliminar tutores')]
    public function destroy(Tutor $tutore): RedirectResponse
    {
        if ($tutore->cadetes()->exists()) {
            return back()->with(
                'error',
                'No se puede eliminar un tutor que tiene cadetes asignados.'
            );
        }
        
        $tutore->delete();

        return redirect()
            ->route('tutores.index')
            ->with('success', 'Tutor eliminado correctamente');
    }

    #[Middleware('permission:descargar reportes')]
    public function ficha(Tutor $tutore)
    {
        $pdf = Pdf::loadView('tutores.ficha', [
            'tutor' => $tutore,
        ]);

        return $pdf->download('ficha-' . $tutore->id . '.pdf');
    }

    #[Middleware('permission:crear tutores')]
    public function plantilla()
    {
        return Excel::download(
            new TutoresPlantillaExport,
            'plantilla_tutores.xlsx'
        );
    }

    #[Middleware('permission:crear tutores')]
    public function import(Request $request): RedirectResponse
    {
        $request->validate([
            'archivo' => ['required', 'file', 'mimes:xlsx,xls,csv', 'max:5120'],
        ]);

        $import = new TutoresImport;
        Excel::import($import, $request->file('archivo'));

        $failures = $import->failures();
        $importados = $import->getImportadosCount();

        if ($failures->isNotEmpty()) {
            $errores = $failures->map(function ($failure) {
                return "Fila {$failure->row()}: " . implode(', ', $failure->errors());
            })->all();

            return redirect()
                ->route('tutores.index')
                ->with('warning', "Se importaron {$importados} tutores, pero {$failures->count()} filas fallaron.")
                ->withErrors(['archivo' => $errores]);
        }

        return redirect()
            ->route('tutores.index')
            ->with('success', "Se importaron {$importados} tutores correctamente.");
    }

    private function createTutor(array $validated): Tutor
    {
        return Tutor::create([
            'dni' => $validated['dni'],
            'apellido' => $validated['apellido'],
            'nombre' => $validated['nombre'],
            'email' => $validated['email'],
            'telefono' => $validated['telefono'],
            'direccion' => $validated['direccion'],
            'observaciones' => $validated['observaciones'] ?? null,
        ]);
    }

    private function updateTutor(Tutor $tutore, array $validated)
    {
        $tutore->update([
            'dni' => $validated['dni'],
            'apellido' => $validated['apellido'],
            'nombre' => $validated['nombre'],
            'email' => $validated['email'],
            'telefono' => $validated['telefono'],
            'direccion' => $validated['direccion'],
            'observaciones' => $validated['observaciones'] ?? null,
        ]);
    }
}
