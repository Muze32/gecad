<?php

namespace App\Http\Requests\Cadetes;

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

        $dni = $this->input('dni', '');
        $apellido = $this->input('apellido', '');
        $nombre = $this->input('nombre', '');
        $anio = $this->input('anio', '');
        $estadoId = $this->input('estadoId', '');
        $situacionEconomica = $this->input('situacionEconomica', '');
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
            'dni' => $dni,
            'apellido' => $apellido,
            'nombre' => $nombre,
            'anio' => $anio,
            'estadoId' => $estadoId,
            'situacionEconomica' => $situacionEconomica,
            'soloInactivos' => $this->boolean('soloInactivos'),
            'orden' => $orden,
            'direccion' => $direccion,
            'porPagina' => $porPagina,
        ]);
    }

    public function rules(): array
    {
        return [
            'dni' => ['nullable', 'string', 'max:12'],
            'apellido' => ['nullable', 'string', 'max:255'],
            'nombre' => ['nullable', 'string', 'max:255'],
            'anio' => ['nullable', 'integer', 'min:1', 'max:3'],
            'estadoId' => ['nullable', 'integer', 'exists:estado_cadetes,id'],
            'situacionEconomica' => ['nullable', 'string'],
            'soloInactivos' => ['boolean'],
            'orden' => ['nullable', 'string', 'in:dni,nombre,anio,estado_id'],
            'direccion' => ['required', 'string', 'in:asc,desc'],
            'porPagina' => ['required', 'integer', 'in:5,10,20'],
        ];
    }
}
