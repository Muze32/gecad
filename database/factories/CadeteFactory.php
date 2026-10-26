<?php

namespace Database\Factories;

use App\Models\EstadoCadete;
use App\Models\Tutor;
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
            'telefono' => fake()->phoneNumber(),
            'direccion_cursado' => fake()->address(),
            'direccion_real' => fake()->address(),
            'anio' => fake()->numberBetween(1, 3),
            'estado_id' => EstadoCadete::query()->inRandomOrder()->value('id'),
            'tutor_id' => Tutor::query()->inRandomOrder()->value('id'),
        ];
    }
}
