<?php

namespace App\Http\Requests\Cadetes;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCadeteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $cadeteId = $this->route('cadete')?->id ?? $this->route('cadete');

        return [
            'dni' => [
                'required',
                'string',
                'max:10',
                Rule::unique('cadetes', 'dni')->ignore($cadeteId)
            ],
            'apellido' => ['required', 'string', 'max:100'],
            'nombre' => ['required', 'string', 'max:100'],
            'email' => [
                'required',
                'string',
                'email',
                'max:100',
                Rule::unique('cadetes', 'email')->ignore($cadeteId)
            ],
            'telefono' => [
                'required',
                'string',
                'max:20',
                Rule::unique('cadetes', 'telefono')->ignore($cadeteId)
            ],
            'direccion_real' => ['required', 'string', 'max:255'],
            'direccion_cursado' => ['required', 'string', 'max:255'],
            'observaciones' => ['nullable', 'string'],
            'anio' => ['required', 'integer', 'min:1', 'max:3'],
            'estado_id' => ['required', 'integer', 'exists:estado_cadetes,id'],
            'tutor_id' => ['required', 'integer', 'exists:tutores,id'],
            'cuotas' => 'array',
            'cuotas.*.id' => ['required', 'integer', 'exists:cuotas,id'],
            'cuotas.*.estado_id' => ['required', 'integer', 'exists:estado_cuotas,id'],
        ];
    }
}
