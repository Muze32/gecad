<?php

namespace App\Http\Requests\Tutores;

use Illuminate\Foundation\Http\FormRequest;

class StoreTutorRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'dni' => ['required', 'string', 'max:10', 'unique:tutores,dni'],
            'apellido' => ['required', 'string', 'max:100'],
            'nombre' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:100', 'unique:tutores,email'],
            'telefono' => ['required', 'string', 'max:20', 'unique:tutores,telefono'],
            'direccion' => ['required', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
        ];
    }
}
