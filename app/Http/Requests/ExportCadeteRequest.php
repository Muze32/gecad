<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Override;

class ExportCadeteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    #[Override]
    protected function prepareForValidation()
    {
        $camposPermitidos = ['dni', 'nombre', 'anio', 'estado_id'];

        $buscar = $this->input('buscar', '');
        $cuotaId = $this->input('cuotaId', '');
        $anio = $this->input('anio', '');
        $orden = $this->input('orden', 'nombre');
        $direccion = $this->input('direccion', 'asc');

        if (!in_array($orden, $camposPermitidos, true)) {
            $orden = 'nombre';
        }

        if (!in_array($direccion, ['asc', 'desc'], true)) {
            $direccion = 'asc';
        }

        $this->merge([
            'buscar' => $buscar,
            'cuotaId' => $cuotaId,
            'anio' => $anio,
            'orden' => $orden,
            'direccion' => $direccion,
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
        ];
    }
}
