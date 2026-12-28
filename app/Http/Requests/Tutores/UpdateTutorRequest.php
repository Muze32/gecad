<?php

namespace App\Http\Requests\Tutores;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTutorRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $tutorId = $this->route('tutore')?->id ?? $this->route('tutore');

        return [
            'dni' => [
                'required',
                'string',
                'max:10',
                Rule::unique('tutores', 'dni')->ignore($tutorId)
            ],
            'apellido' => ['required', 'string', 'max:100'],
            'nombre' => ['required', 'string', 'max:100'],
            'email' => [
                'required',
                'string',
                'email',
                'max:100',
                Rule::unique('tutores', 'email')->ignore($tutorId)
            ],
            'telefono' => [
                'required',
                'string',
                'max:20',
                Rule::unique('tutores', 'telefono')->ignore($tutorId)
            ],
            'cadete_ids' => ['nullable', 'array'],
            'cadete_ids.*' => ['integer', 'exists:cadetes,id'],
            'direccion' => ['required', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
        ];
    }
}
