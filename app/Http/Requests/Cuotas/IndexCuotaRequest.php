<?php

namespace App\Http\Requests\Cuotas;

use Illuminate\Foundation\Http\FormRequest;
use Override;

class IndexCuotaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    #[Override]
    protected function prepareForValidation(): void
    {
        $camposPermitidos = ['monto', 'mes', 'anio', 'anio_cursado'];

        $mes = $this->input('mes', '');
        $anio = $this->input('anio', '');
        $anio_cursado = $this->input('anio_cursado', '');
        $orden = $this->input('orden', 'anio');
        $direccion = $this->input('direccion', 'asc');
        $porPagina = (int) $this->input('porPagina', 5);

        if (!in_array($orden, $camposPermitidos, true)) {
            $orden = 'anio';
        }

        if (!in_array($direccion, ['asc', 'desc'], true)) {
            $direccion = 'asc';
        }

        if (!in_array($porPagina, [5, 10, 20], true)) {
            $porPagina = 5;
        }

        $this->merge([
            'mes' => $mes,
            'anio' => $anio,
            'anio_cursado' => $anio_cursado,
            'orden' => $orden,
            'direccion' => $direccion,
            'porPagina' => $porPagina,
        ]);
    }

    public function rules(): array
    {
        $anioActual = date('Y');

        return [
            'mes' => ['nullable', 'integer', 'min:1', 'max:12'],
            'anio' => ['nullable', 'integer', 'min:2000', "max:$anioActual"],
            'anio_cursado' => ['nullable', 'integer', 'min:1', 'max:3'],
            'orden' => ['nullable', 'string', 'in:monto,mes,anio,anio_cursado'],
            'direccion' => ['required', 'string', 'in:asc,desc'],
            'porPagina' => ['required', 'integer', 'in:5,10,20'],
        ];
    }
}
