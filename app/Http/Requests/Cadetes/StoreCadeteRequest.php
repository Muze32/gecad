<?php

namespace App\Http\Requests\Cadetes;

use Illuminate\Foundation\Http\FormRequest;
use Override;

class StoreCadeteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    private function isAssigned($register): bool
    {
        return $register['estado_id'] !== -1;
    }

    #[Override]
    protected function prepareForValidation(): void
    {
        $registros = $this->input('cuotas', []);

        $registrosFiltrados = array_filter(
            $registros,
            fn($register) => $this->isAssigned($register)
        );

        $this->merge([
            'cuotas' => array_values($registrosFiltrados),
        ]);
    }

    public function rules(): array
    {
        return [
            'dni' => ['required', 'string', 'max:10', 'unique:cadetes,dni'],
            'apellido' => ['required', 'string', 'max:100'],
            'nombre' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:100', 'unique:cadetes,email'],
            'telefono' => ['required', 'string', 'max:20', 'unique:cadetes,telefono'],
            'direccion_real' => ['required', 'string', 'max:255'],
            'direccion_cursado' => ['required', 'string', 'max:255'],
            'anio' => ['required', 'integer', 'min:1', 'max:3'],
            'observaciones' => ['nullable', 'string'],
            'estado_id' => ['required', 'integer', 'exists:estado_cadetes,id'],
            'tutor_id' => ['required', 'integer', 'exists:tutores,id'],
            'cuotas' => 'array',
            'cuotas.*.id' => ['required', 'integer', 'exists:cuotas,id'],
            'cuotas.*.estado_id' => ['required', 'integer', 'exists:estado_cuotas,id'],
        ];
    }
}
