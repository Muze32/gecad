<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\EstadoCuota;
use App\Models\Cuota;
use App\Models\Cadete;

class RelacionesSeeder extends Seeder
{
    public function run(): void
    {
        $cuotasPorAnio = Cuota::all()->groupBy('anio_cursado');
        $estados = EstadoCuota::all();

        $idPagada = $estados->firstWhere('nombre', 'Pagada')->id;

        foreach (Cadete::all() as $cadete) {
            $cuotas = $cuotasPorAnio->get($cadete->anio, collect());

            foreach ($cuotas as $cuota) {
                $estadoId = $estados->random()->id;

                $cuota->cadetes()->attach([
                    $cadete->id => [
                        'estado_id' => $estadoId,
                        'fecha_pago' => $estadoId === $idPagada
                            ? now()->startOfYear()->addDays(rand(0, now()->dayOfYear - 1))
                            : null,
                    ],
                ]);
            }
        }
    }
}
