<?php

namespace Database\Seeders;

use App\Models\Cuota;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class CuotaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $combinaciones = [];

        $inicio = Carbon::create(2025, 1, 1, 0);
        $fin = Carbon::now()->addMonths(7)->startOfMonth();

        for ($fecha = $inicio->copy(); $fecha <= $fin; $fecha->addMonth()) {
            for ($anioCursado = 1; $anioCursado <= 3; $anioCursado++) {
                $combinaciones[] = [
                    'mes' => $fecha->month,
                    'anio' => $fecha->year,
                    'anio_cursado' => $anioCursado,
                ];
            }
        }

        shuffle($combinaciones);

        foreach ($combinaciones as $combinacion) {
            Cuota::factory()->create([
                ...$combinacion,
                'fecha_vencimiento' => Carbon::create(
                    $combinacion['anio'],
                    $combinacion['mes'],
                    fake()->numberBetween(1, 28)
                ),
            ]);
        }
    }
}
