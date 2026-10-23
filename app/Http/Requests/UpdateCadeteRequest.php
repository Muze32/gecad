<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCadeteRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $cadeteId = $this->route('cadete')?->id ?? $this->route('carrera');

        return [
            'dni' => [
                'required',
                'string',
                'max:10',
                Rule::unique('cadetes', 'dni')->ignore($cadeteId)
            ],
            'apellido' => [
                'required',
                'string',
                'max:100'
            ],
            'nombre' => [
                'required',
                'string',
                'max:100'
            ],
            'email' => [
                'required',
                'string',
                'email',
                'max:100',
                Rule::unique('cadetes', 'email')->ignore($cadeteId)
            ],
            'email_tutor' => [
                'required',
                'string',
                'email',
                'max:100'
            ],
            'telefono' => [
                'required',
                'string',
                'max:20',
                Rule::unique('cadetes', 'telefono')->ignore($cadeteId)
            ],
            'anio' => [
                'required',
                'integer',
                'min:1',
                'max:3'
            ],
            'estado_id' => [
                'required',
                'integer',
                'exists:estado_cadetes,id'
            ],
        ];
    }
}
