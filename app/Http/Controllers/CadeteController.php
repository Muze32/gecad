<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCadeteRequest;
use App\Http\Requests\UpdateCadeteRequest;
use App\Models\Cadete;
use App\Models\EstadoCadete;
use App\Models\Cuota;
use App\Models\EstadoCuota;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Attributes\Controllers\Middleware;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Exports\CadetesExport;
use App\Http\Requests\IndexCadeteRequest;
use App\Http\Requests\ExportCadeteRequest;
use App\Models\Tutor;
use Maatwebsite\Excel\Facades\Excel;

class CadeteController extends Controller
{
    #[Middleware('permission:listar cadetes')]
    public function index(IndexCadeteRequest $request)
    {
        //Obtiene los campos para filtrar los cadetes por nombre y por cuotas
        $validated = $request->validated();

        $cadetes = Cadete::with('cuotas', 'estado')
            ->when($validated['dni'] !== '', function ($query) use ($validated) {
                $query->where('dni', 'like', "{$validated['dni']}%");
            })
            ->when($validated['apellido'] !== '', function ($query) use ($validated) {
                $query->where('apellido', 'like', "%{$validated['apellido']}%");
            })
            ->when($validated['nombre'] !== '', function ($query) use ($validated) {
                $query->where('nombre', 'like', "%{$validated['nombre']}%");
            })
            ->when($request->filled('anio'), function ($query) use ($validated) {
                $query->where('anio', $validated['anio']);
            })
            ->when($request->filled('estadoId'), function ($query) use ($validated) {
                $query->where('estado_id', $validated['estadoId']);
            })
            ->orderBy($validated['orden'], $validated['direccion'])
            ->paginate($validated['porPagina'])
            ->withQueryString();

        return Inertia::render('Cadetes/Index', [
            'cadetes' => $cadetes,
            'estados' => EstadoCadete::all(),
            'filtros' => [
                'dni' => $validated['dni'],
                'apellido' => $validated['apellido'],
                'nombre' => $validated['nombre'],
                'anio' => $validated['anio'],
                'estadoId' => $validated['estadoId'],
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

        return Inertia::render('Cadetes/Create', [
            'estadoCadetes' => EstadoCadete::all(),
            'estadoCuotas' => EstadoCuota::all(),
            'cuotas' => Cuota::orderBy('anio_cursado')->orderBy('fecha_vencimiento')->get(),
            'tutores' => $tutores,
        ]);
    }

    private function updateCuotasCadete(Cadete $cadete, array $cuotasValidadas): void
    {
        $cuotas = collect($cuotasValidadas ?? [])
            ->mapWithKeys(fn($cuota) => [
                $cuota['id'] => ['estado_id' => $cuota['estado_id']],
            ])
            ->all();

        $cadete->cuotas()->sync($cuotas);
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
            'estado_id' => $validated['estado_id'],
            'tutor_id' => $validated['tutor_id'],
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

    #[Middleware('permission:ver cadetes')]
    public function show(Cadete $cadete)
    {
        $cadete->load('estado', 'tutor', 'cuotasCadete.estado', 'cuotasCadete.cuota');

        return Inertia::render('Cadetes/Show', [
            'cadete' => $cadete,
        ]);
    }

    #[Middleware('permission:editar cadetes')]
    public function edit(Cadete $cadete)
    {
        $cadete->load('cuotasCadete');
        $tutores = Tutor::query()->select('id', 'apellido', 'nombre')->get();

        return Inertia::render('Cadetes/Edit', [
            'cadete' => $cadete,
            'estadoCadetes' => EstadoCadete::all(),
            'cuotas' => Cuota::where('anio', $cadete->anio)->get(),
            'estadoCuotas' => EstadoCuota::all(),
            'tutores' => $tutores,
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
        $cadete->delete();

        return redirect()
            ->route('cadetes.index')
            ->with('success', 'Cadete eliminado correctamente');
    }

    #[Middleware('permission:descargar reportes')]
    public function ficha(Cadete $cadete)
    {
        $cadete->load('cuotas');
        $fecha = date("d-m-Y");

        $pdf = Pdf::loadView('cadetes.ficha', [
            'cadete' => $cadete,
            'fecha' => $fecha,
        ]);

        return $pdf->download('ficha-' . $cadete->id . '.pdf');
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
}
