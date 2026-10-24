<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class CuotaFactory extends Factory
{
    public function definition(): array
    {
        return [
            'monto' => fake()->randomFloat(2, 30000, 80000),
            'periodo' => fake()->monthName(),
            'anio' => fake()->numberBetween(1, 3),
            'fecha_pendiente' => fake()->dateTimeBetween('now', '+3 months'),
            'fecha_vencimiento' => fake()->dateTimeBetween('+4 months', '+5 months'),
        ];
    }
}
