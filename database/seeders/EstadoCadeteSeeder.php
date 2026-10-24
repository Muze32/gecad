<?php

namespace Database\Seeders;

use App\Models\EstadoCadete;
use Illuminate\Database\Seeder;

class EstadoCadeteSeeder extends Seeder
{
    public function run(): void
    {
        EstadoCadete::create(['nombre' => 'Al día']);
        EstadoCadete::create(['nombre' => 'Moroso']);
        EstadoCadete::create(['nombre' => 'Inactivo']);
    }
}
