<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class TutorFactory extends Factory
{
    public function definition(): array
    {
        return [
            'dni' => fake()->unique()->numerify('########'),
            'apellido' => fake()->lastName(),
            'nombre' => fake()->firstName(),
            'email' => fake()->unique()->safeEmail(),
            'telefono' => fake()->unique()->phoneNumber(),
            'direccion' => fake()->address(),
        ];
    }
}
