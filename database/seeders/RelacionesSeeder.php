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
        $estados = EstadoCuota::pluck('id');

        //Asigna a cada cadete todas las cuotas de su respectivo año
        foreach (Cadete::all() as $cadete) {
            $cuotas = $cuotasPorAnio->get($cadete->anio, collect());

            foreach ($cuotas as $cuota) {
                $cuota->cadetes()->attach([
                    $cadete->id => [
                        'estado_id' => $estados->random(),
                    ],
                ]);
            }
        }
    }
}
