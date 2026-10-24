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
        $cuota1 = Cuota::where('id', 1)->firstOrFail();
        $cuota2 = Cuota::where('id', 2)->firstOrFail();
        $cuota3 = Cuota::where('id', 3)->firstOrFail();
        $cuota4 = Cuota::where('id', 4)->firstOrFail();

        $cadete1 = Cadete::where('id', 1)->firstOrFail();
        $cadete2 = Cadete::where('id', 2)->firstOrFail();
        $cadete3 = Cadete::where('id', 3)->firstOrFail();
        $cadete4 = Cadete::where('id', 4)->firstOrFail();

        $cuota1->cadetes()->attach([
            $cadete1->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
            $cadete2->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
        ]);

        $cuota2->cadetes()->attach([
            $cadete1->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
            $cadete3->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
            $cadete4->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
        ]);

        $cuota3->cadetes()->attach([
            $cadete1->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
            $cadete2->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
            $cadete3->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
            $cadete4->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ],
        ]);

        $cuota4->cadetes()->attach([
            $cadete1->id => [
                'estado_id' => EstadoCuota::query()->inRandomOrder()->value('id')
            ]
        ]);
    }
}
