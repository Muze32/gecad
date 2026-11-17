<?php

namespace App\Http\Requests\Cadetes;

use Illuminate\Foundation\Http\FormRequest;
use Override;

class ExportCadeteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    #[Override]
    protected function prepareForValidation(): void
    {
        $camposPermitidos = ['dni', 'nombre', 'anio', 'estado_id'];

        $dni = $this->input('dni', '');
        $apellido = $this->input('apellido', '');
        $nombre = $this->input('nombre', '');
        $anio = $this->input('anio', '');
        $estadoId = $this->input('estadoId', '');
        $desactivados = filter_var(
            $this->input('desactivados', false),
            FILTER_VALIDATE_BOOLEAN
        );
        $orden = $this->input('orden', 'nombre');
        $direccion = $this->input('direccion', 'asc');

        if (!in_array($orden, $camposPermitidos, true)) {
            $orden = 'nombre';
        }

        if (!in_array($direccion, ['asc', 'desc'], true)) {
            $direccion = 'asc';
        }

        $this->merge([
            'dni' => $dni,
            'apellido' => $apellido,
            'nombre' => $nombre,
            'anio' => $anio,
            'estadoId' => $estadoId,
            'desactivados' => $desactivados,
            'orden' => $orden,
            'direccion' => $direccion,
        ]);
    }

    public function rules(): array
    {
        return [
            'dni' => ['nullable', 'string', 'max:12'],
            'apellido' => ['nullable', 'string', 'max:255'],
            'nombre' => ['nullable', 'string', 'max:255'],
            'anio' => ['nullable', 'integer', 'min:1', 'max:3'],
            'estadoId' => ['nullable', 'exists:estado_cadetes,id'],
            'desactivados' => ['required', 'boolean'],
            'orden' => ['nullable', 'string', 'in:dni,nombre,anio,estado_id'],
            'direccion' => ['required', 'string', 'in:asc,desc'],
        ];
    }
}
