<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class IndexDashboardRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $anio = $this->input('anio', '');
        $anio_cursado = $this->input('anio_cursado', '');
        $fecha = $this->input('fecha', now()->toDateString());

        $this->merge([
            'anio' => $anio,
            'anio_cursado' => $anio_cursado,
            'fecha' => $fecha,
        ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'anio' => ['nullable', 'integer', 'min:2000'],
            'anio_cursado' => ['nullable', 'integer', 'min:1', 'max:3'],
            'fecha' => ['nullable', 'date'],
        ];
    }
}
