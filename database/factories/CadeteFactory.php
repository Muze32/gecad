<?php

namespace Database\Factories;

use App\Models\EstadoCadete;
use Illuminate\Database\Eloquent\Factories\Factory;

class CadeteFactory extends Factory
{
    public function definition(): array
    {
        return [
            'dni' => fake()->unique()->numerify('########'),
            'apellido' => fake()->lastName(),
            'nombre' => fake()->firstName(),
            'email' => fake()->unique()->safeEmail(),
            'email_tutor' => fake()->safeEmail(),
            'telefono' => fake()->phoneNumber(),
            'anio' => fake()->numberBetween(1, 3),
            'estado_id' => EstadoCadete::query()->inRandomOrder()->value('id'),
        ];
    }
}
