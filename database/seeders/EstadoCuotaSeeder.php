<?php

namespace Database\Seeders;

use App\Models\EstadoCuota;
use Illuminate\Database\Seeder;

class EstadoCuotaSeeder extends Seeder
{
    public function run(): void
    {
        EstadoCuota::create(['nombre' => 'Pagada']);
        EstadoCuota::create(['nombre' => 'Pendiente']);
        EstadoCuota::create(['nombre' => 'Vencida']);
    }
}
