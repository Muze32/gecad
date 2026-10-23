<?php

namespace Database\Seeders;

use App\Models\EstadoCadete;
use Illuminate\Database\Seeder;

class EstadoCadeteSeeder extends Seeder
{
    public function run(): void
    {
        EstadoCadete::create(['estado' => 'Al día']);
        EstadoCadete::create(['estado' => 'Moroso']);
        EstadoCadete::create(['estado' => 'Inactivo']);
    }
}
