<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\Export;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class CadetesExport implements Export, WithMultipleSheets
{
    protected $filters;

    public function __construct(array $filters)
    {
        $this->filters = $filters;
    }

    public function sheets(): array
    {
        $anio = $this->filters['anio'] ?? '';

        if ($anio !== '') {
            return [
                new CadetesPorAnioExport((int) $anio, $this->filters),
            ];
        }
        
        return [
            new CadetesPorAnioExport(1, $this->filters),
            new CadetesPorAnioExport(2, $this->filters),
            new CadetesPorAnioExport(3, $this->filters),
        ];
    }
}
