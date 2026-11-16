<?php

namespace App\Http\Requests\Tutores;

use Illuminate\Foundation\Http\FormRequest;
use Override;

class IndexTutorRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    #[Override]
    protected function prepareForValidation(): void
    {
        $camposPermitidos = ['dni', 'nombre'];

        $dni = $this->input('dni', '');
        $apellido = $this->input('apellido', '');
        $nombre = $this->input('nombre', '');
        $desactivados = $this->boolean('desactivados', false);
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
            'desactivados' => $desactivados,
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
            'desactivados' => ['required', 'boolean'],
            'orden' => ['nullable', 'string', 'in:dni,nombre'],
            'direccion' => ['required', 'string', 'in:asc,desc'],
            'porPagina' => ['required', 'integer', 'in:5,10,20'],
        ];
    }
}
