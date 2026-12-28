<?php

namespace App\Imports;

use App\Models\Cadete;
use App\Models\Cuota;
use App\Models\EstadoCadete;
use App\Models\EstadoCuota;
use App\Models\Tutor;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class CadetesImport implements
    ToModel,
    WithHeadingRow,
    WithValidation,
    SkipsOnFailure,
    SkipsEmptyRows
{
    use SkipsFailures;

    private int $importados = 0;

    /** @var Collection<string, int> */
    private Collection $estadosPorNombre;

    private int $estadoDefaultId;

    private ?int $idPendiente;

    /** @var Collection<int, Collection<int, Cuota>> */
    private Collection $cuotasPorAnio;

    public function __construct()
    {
        $estados = EstadoCadete::query()->get(['id', 'nombre']);

        $this->estadosPorNombre = $estados->mapWithKeys(
            fn(EstadoCadete $estado) => [Str::lower(trim($estado->nombre)) => $estado->id]
        );

        $this->estadoDefaultId = $this->estadosPorNombre->get('activo')
            ?? ($estados->first()?->id ?? 1);

        $this->idPendiente = EstadoCuota::where('nombre', 'Pendiente')->value('id');

        $this->cuotasPorAnio = Cuota::query()
            ->where('anio', now()->year)
            ->orderBy('mes')
            ->get()
            ->groupBy('anio_cursado');
    }

    public function model(array $row): Cadete
    {
        $this->importados++;

        $estadoKey = isset($row['estado']) ? Str::lower(trim((string) $row['estado'])) : '';
        $estadoId = $estadoKey !== ''
            ? ($this->estadosPorNombre->get($estadoKey) ?? $this->estadoDefaultId)
            : $this->estadoDefaultId;

        $tutorId = null;
        if (! empty($row['dni_tutor'])) {
            $tutorId = Tutor::where('dni', $row['dni_tutor'])->value('id');
        }

        $cadete = Cadete::create([
            'dni' => $row['dni'],
            'apellido' => $row['apellido'],
            'nombre' => $row['nombre'],
            'email' => $row['email'],
            'telefono' => $row['telefono'],
            'direccion_real' => $row['direccion_real'],
            'direccion_cursado' => $row['direccion_cursado'],
            'anio' => (int) $row['anio'],
            'estado_id' => $estadoId,
            'tutor_id' => $tutorId,
        ]);

        $cuotas = $this->cuotasPorAnio->get((int) $cadete->anio, collect());
        if ($this->idPendiente && $cuotas->isNotEmpty()) {
            $attachData = $cuotas->mapWithKeys(fn(Cuota $cuota) => [
                $cuota->id => ['estado_id' => $this->idPendiente, 'monto' => $cuota->monto],
            ])->all();

            $cadete->cuotas()->syncWithoutDetaching($attachData);
        }

        return $cadete;
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function prepareForValidation(array $data, int $index): array
    {
        foreach (['dni', 'apellido', 'nombre', 'email', 'telefono', 'direccion_real', 'direccion_cursado', 'estado', 'dni_tutor'] as $campo) {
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
            'telefono' => ['required', 'string', 'max:20', 'unique:cadetes,telefono'],
            'direccion_real' => ['required', 'string', 'max:255'],
            'direccion_cursado' => ['required', 'string', 'max:255'],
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
