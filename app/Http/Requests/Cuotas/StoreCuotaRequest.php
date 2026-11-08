<?php

namespace App\Http\Requests\Cuotas;

use Illuminate\Foundation\Http\FormRequest;

class StoreCuotaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $anioActual = date('Y') + 5;

        return [
            'monto' => ['required', 'numeric', 'min:0', 'decimal:0,2'],
            'mes' => ['required', 'integer', 'min:1', 'max:12'],
            'anio' => ['required', 'integer', 'min:2000', "max:$anioActual"],
            'anio_cursado' => ['required', 'integer', 'min:1', 'max:3'],
            'fecha_vencimiento' => ['nullable', 'date', 'after_or_equal:today']
        ];
    }
}
