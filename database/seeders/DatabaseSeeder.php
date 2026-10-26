<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $this->call([
            EstadoCadeteSeeder::class,
            CadeteSeeder::class,
            EstadoCuotaSeeder::class,
            CuotaSeeder::class,
            RelacionesSeeder::class,
            RolesAndPermissionsSeeder::class,
        ]);
    }
}
