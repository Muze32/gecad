<?php

namespace App\Imports;

use App\Models\Tutor;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class TutoresImport implements
    ToModel,
    WithHeadingRow,
    WithValidation,
    SkipsOnFailure,
    SkipsEmptyRows
{
    use SkipsFailures;

    private int $importados = 0;

    public function model(array $row): Tutor
    {
        $this->importados++;

        return new Tutor([
            'dni' => $row['dni'],
            'apellido' => $row['apellido'],
            'nombre' => $row['nombre'],
            'email' => $row['email'],
            'telefono' => $row['telefono'],
            'direccion' => $row['direccion'],
        ]);
    }

    /**
     * Normaliza valores numéricos de Excel (dni, telefono) a string antes de validar.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function prepareForValidation(array $data, int $index): array
    {
        foreach (['dni', 'apellido', 'nombre', 'email', 'telefono', 'direccion'] as $campo) {
            if (isset($data[$campo])) {
                $data[$campo] = trim((string) $data[$campo]);
            }
        }

        if (isset($data['dni'])) {
            $data['dni'] = str_replace('.', '', $data['dni']);
        }

        return $data;
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'dni' => ['required', 'string', 'max:12', 'unique:tutores,dni'],
            'apellido' => ['required', 'string', 'max:100'],
            'nombre' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:150', 'unique:tutores,email'],
            'telefono' => ['required', 'string', 'max:20', 'unique:tutores,telefono'],
            'direccion' => ['required', 'string', 'max:255'],
        ];
    }

    public function getImportadosCount(): int
    {
        return $this->importados;
    }
}
