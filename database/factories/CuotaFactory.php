<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class CuotaFactory extends Factory
{
    public function definition(): array
    {
        return [
            'monto' => fake()->randomFloat(2, 30000, 150000),
            'mes' => (int) fake()->numberBetween(1, 12),
            'anio' => (int) fake()->numberBetween(2026, 2028),
            'anio_cursado' => fake()->numberBetween(1, 3),
            'fecha_vencimiento' => fake()->dateTimeBetween('+3 months', '+7 months'),
        ];
    }
}
