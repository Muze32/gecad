<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class CuotaFactory extends Factory
{
    public function definition(): array
    {
        return [
            'monto' => fake()->randomFloat(2, 30000, 80000),
            'fecha_pendiente' => fake()->dateTimeBetween('now', '2026-12-01'),
            'fecha_vencimiento' => fake()->dateTimeBetween('2026-12-01', '2027-03-01'),
        ];
    }
}
