<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Override;

class IndexCadeteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    #[Override]
    protected function prepareForValidation(): void
    {
        $camposPermitidos = ['dni', 'nombre', 'anio', 'estado_id'];

        $buscar = $this->input('buscar', '');
        $cuotaId = $this->input('cuotaId', '');
        $anio = $this->input('anio', '');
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
            'cuotaId' => $cuotaId,
            'anio' => $anio,
            'orden' => $orden,
            'direccion' => $direccion,
            'porPagina' => $porPagina,
        ]);
    }

    public function rules(): array
    {
        return [
            'buscar' => ['nullable', 'string', 'max:255'],
            'anio' => ['nullable', 'integer', 'min:1', 'max:3'],
            'cuotaId' => ['nullable', 'integer', 'exists:cuotas,id'],
            'orden' => ['nullable', 'string', 'in:dni,nombre,anio,estado_id'],
            'direccion' => ['required', 'string', 'in:asc,desc'],
            'porPagina' => ['required', 'integer', 'in:5,10,20'],
        ];
    }
}
