<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Override;

class CreateCadeteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    #[Override]
    protected function prepareForValidation(): void
    {
        $camposPermitidos = ['dni', 'nombre', 'estado_id', 'anio'];

        $buscar = $this->input('buscar', '');
        $orden = $this->input('orden', 'nombre');
        $direccion = $this->input('direccion', 'asc');
        $porPagina = (int) $this->input('porPagina', 5);

        if (!in_array($orden, $camposPermitidos, true)) {
            $orden = 'nombre';
        }

        if (!in_array($direccion, ['asc', 'desc'], true)) {
            $direccion = 'asc';
        }

        if (!in_array($porPagina, [5, 10, 20], true)) {
            $porPagina = 5;
        }

        $this->merge([
            'buscar' => $buscar,
            'orden' => $orden,
            'direccion' => $direccion,
            'porPagina' => $porPagina,
        ]);
    }

    public function rules(): array
    {
        return [
            'buscar' => ['nullable', 'string', 'max:255'],
            'cuotaId' => ['nullable', 'integer', 'exists:cuotas,id'],
            'orden' => ['nullable', 'string', 'in:dni,nombre,estado_id,anio'],
            'direccion' => ['required', 'string', 'in:asc,desc'],
            'porPagina' => ['required', 'integer', 'in:5,10,20'],
        ];
    }
}
