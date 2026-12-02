<?php

namespace App\Imports;

use App\Models\Cadete;
use App\Models\EstadoCadete;
use App\Models\Tutor;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class CadetesImport implements
    ToModel,
    WithHeadingRow,
    WithValidation,
    SkipsOnFailure
{
    use SkipsFailures;

    private int $importados = 0;

    /** @var Collection<string, int> */
    private Collection $estadosPorNombre;

    private int $estadoDefaultId;

    public function __construct()
    {
        $estados = EstadoCadete::query()->get(['id', 'nombre']);

        $this->estadosPorNombre = $estados->mapWithKeys(
            fn (EstadoCadete $estado) => [Str::lower(trim($estado->nombre)) => $estado->id]
        );

        $this->estadoDefaultId = $this->estadosPorNombre->get('al día')
            ?? $this->estadosPorNombre->get('al dia')
            ?? ($estados->first()?->id ?? 1);
    }

    public function model(array $row): Cadete
    {
        $this->importados++;

        $estadoKey = isset($row['estado']) ? Str::lower(trim((string) $row['estado'])) : '';
        $estadoId = $estadoKey !== ''
            ? ($this->estadosPorNombre->get($estadoKey) ?? $this->estadoDefaultId)
            : $this->estadoDefaultId;

        $cadete = Cadete::create([
            'dni' => $row['dni'],
            'apellido' => $row['apellido'],
            'nombre' => $row['nombre'],
            'email' => $row['email'],
            'email_tutor' => $row['email_tutor'],
            'telefono' => $row['telefono'],
            'anio' => (int) $row['anio'],
            'estado_id' => $estadoId,
        ]);

        if (! empty($row['dni_tutor'])) {
            $tutor = Tutor::where('dni', $row['dni_tutor'])->first();
            if ($tutor) {
                $cadete->tutores()->syncWithoutDetaching([$tutor->id]);
            }
        }

        return $cadete;
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function prepareForValidation(array $data, int $index): array
    {
        foreach (['dni', 'apellido', 'nombre', 'email', 'email_tutor', 'telefono', 'estado', 'dni_tutor'] as $campo) {
            if (isset($data[$campo])) {
                $data[$campo] = trim((string) $data[$campo]);
            }
        }

        return $data;
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'dni' => ['required', 'string', 'max:12', 'unique:cadetes,dni'],
            'apellido' => ['required', 'string', 'max:100'],
            'nombre' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:150', 'unique:cadetes,email'],
            'email_tutor' => ['required', 'string', 'email', 'max:150'],
            'telefono' => ['required', 'string', 'max:20', 'unique:cadetes,telefono'],
            'anio' => ['required', 'integer', 'in:1,2,3'],
            'estado' => ['nullable', 'string', 'max:50'],
            'dni_tutor' => ['nullable', 'string', 'max:12'],
        ];
    }

    public function getImportadosCount(): int
    {
        return $this->importados;
    }
}
