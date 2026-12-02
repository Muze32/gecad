<?php

namespace App\Http\Controllers;

use App\Models\EstadoCadete;
use App\Models\EstadoCuota;
use Illuminate\Http\Request;
use Illuminate\Routing\Attributes\Controllers\Middleware;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Activitylog\Models\Activity;

class AuditoriaController extends Controller
{
    #[Middleware('permission:ver auditoria contable')]
    public function index(Request $request): Response
    {
        return $this->renderAuditoria($request, [
            'logName' => 'contable',
            'titulo' => 'Auditoría Contable',
            'subtitulo' => 'Registro de cambios sobre cadetes, tutores y cuotas.',
            'rutaBase' => '/auditoria',
            'modelos' => ['Cadete', 'Tutor', 'Cuota', 'CuotaCadete'],
        ]);
    }

    #[Middleware('permission:ver auditoria seguridad')]
    public function seguridad(Request $request): Response
    {
        return $this->renderAuditoria($request, [
            'logName' => 'seguridad',
            'titulo' => 'Auditoría de Seguridad',
            'subtitulo' => 'Registro de cambios sobre usuarios, roles y permisos.',
            'rutaBase' => '/auditoria/seguridad',
            'modelos' => ['User', 'Role', 'Permission'],
        ]);
    }

    /**
     * @param  array{logName: string, titulo: string, subtitulo: string, rutaBase: string, modelos: array<int, string>}  $config
     */
    private function renderAuditoria(Request $request, array $config): Response
    {
        $evento = (string) $request->input('evento', '');
        $modelo = (string) $request->input('modelo', '');
        $porPagina = (int) $request->input('porPagina', 15);

        $actividades = Activity::query()
            ->inLog($config['logName'])
            ->with('causer:id,name,email')
            ->when($evento !== '' && $evento !== 'all', function ($query) use ($evento) {
                if ($evento === 'deleted') {
                    $query->where(function ($q) {
                        $q->where('event', 'deleted')
                            ->orWhere('properties->attributes->desactivado', true);
                    });
                } else {
                    $query->where('event', $evento);
                }
            })
            ->when($modelo !== '' && $modelo !== 'all', function ($query) use ($modelo) {
                $query->where('subject_type', 'like', "%\\{$modelo}");
            })
            ->latest('created_at')
            ->paginate($porPagina)
            ->withQueryString();

        $estadosCuota = EstadoCuota::pluck('nombre', 'id');
        $estadosCadete = EstadoCadete::pluck('nombre', 'id');

        $actividades->getCollection()->transform(function (Activity $act) use ($estadosCuota, $estadosCadete) {
            $props = $act->properties->toArray();
            $mapaEstados = str_ends_with((string) $act->subject_type, 'CuotaCadete')
                ? $estadosCuota
                : $estadosCadete;

            foreach (['attributes', 'old'] as $section) {
                if (isset($props[$section]['estado_id'])) {
                    $id = $props[$section]['estado_id'];
                    $props[$section]['estado'] = $mapaEstados[$id] ?? $id;
                    unset($props[$section]['estado_id']);
                }
            }

            $act->properties = collect($props);

            return $act;
        });

        return Inertia::render('Auditoria/Index', [
            'actividades' => $actividades,
            'titulo' => $config['titulo'],
            'subtitulo' => $config['subtitulo'],
            'rutaBase' => $config['rutaBase'],
            'modelos' => $config['modelos'],
            'filtros' => [
                'evento' => $evento !== '' ? $evento : 'all',
                'modelo' => $modelo !== '' ? $modelo : 'all',
                'porPagina' => (string) $porPagina,
            ],
        ]);
    }
}
