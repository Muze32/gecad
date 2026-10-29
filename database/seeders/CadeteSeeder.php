<?php

namespace Database\Seeders;

use App\Models\Cadete;
use Illuminate\Database\Seeder;

class CadeteSeeder extends Seeder
{
    public function run(): void
    {
        Cadete::factory()->count(100)->create();
    }
}
