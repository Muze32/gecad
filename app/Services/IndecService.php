<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use RuntimeException;

class IndecService
{
    public function obtenerIPC(): array
    {
        $anioActual = date('Y');
        $mesActual = date('n');

        $respuesta = Http::withToken(config('services.indec.token'))
            ->get(config('services.indec.url'), [
                'region' => 'ilike.nacional',
                'anio' => 'eq.' . $anioActual,
                'mes' => 'eq.' . $mesActual,
                'nivel' => 'eq.Nivel General',
                'tipo_de_indicador' => 'eq.v_m',
                'select' => 'periodo,anio,mes,region,nivel,descripcion,tipo_de_indicador,valor',
                'order' => 'periodo.asc',
            ]);

        if ($respuesta->failed()) {
            throw new RuntimeException(
                'Error al consultar la API del INDEC: ' . $respuesta->status()
            );
        }

        return $respuesta->json();
    }
}
