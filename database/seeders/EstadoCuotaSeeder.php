<?php

namespace Database\Seeders;

use App\Models\EstadoCuota;
use Illuminate\Database\Seeder;

class EstadoCuotaSeeder extends Seeder
{
    public function run(): void
    {
        EstadoCuota::create(['estado' => 'Pagada']);
        EstadoCuota::create(['estado' => 'Pendiente']);
        EstadoCuota::create(['estado' => 'Vencida']);
    }
}
