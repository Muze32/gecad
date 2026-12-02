<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\EstadoCuota;
use App\Models\Cuota;
use App\Models\Cadete;
use App\Models\EstadoCadete;
use RuntimeException;

class RelacionesSeeder extends Seeder
{
    public function run(): void
    {
        $cuotasPorAnio = Cuota::all()->groupBy('anio_cursado');
        $estados = EstadoCuota::all();

        $idPagada = $estados->firstWhere('nombre', 'Pagada')->id;
        $idAlDia = EstadoCadete::where('nombre', 'Al día')->value('id');

        if (!$idPagada || $estados->isEmpty()) {
            throw new RuntimeException('No se encontraron los estados de cuotas necesarios.');
        }

        foreach (Cadete::all() as $cadete) {
            $cuotas = $cuotasPorAnio
                ->filter(fn($_, $anio) => $anio <= $cadete->anio)
                ->flatten();

            foreach ($cuotas as $cuota) {
                $estadoId = $estados->random()->id;

                $cuota->cadetes()->attach([
                    $cadete->id => [
                        'estado_id' => $estadoId,
                        'monto' => $cuota->monto,
                        'fecha_pago' => $estadoId === $idPagada
                            ? now()->startOfYear()->addDays(rand(0, now()->dayOfYear - 1))
                            : null,
                    ],
                ]);
            }
            
            $cadete->actualizarEstado();
        }
    }
}
