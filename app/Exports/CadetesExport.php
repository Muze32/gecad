<?php

namespace App\Exports;

use App\Models\Cadete;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\Exportable;
use Maatwebsite\Excel\Concerns\RegistersEventListeners;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;

class CadetesExport implements FromQuery, WithHeadings, WithMapping, ShouldAutoSize, WithEvents, WithStyles
{
    use Exportable, RegistersEventListeners;

    protected $filters;

    //Recibimos los filtros validados desde el controlador
    public function __construct(array $filters)
    {
        $this->filters = $filters;
    }

    public function query(): Builder
    {
        // Reutilizamos la lógica de Eloquent sin ejecutar .get() o .paginate()
        return Cadete::with('cuotas', 'estado')
            ->when(($this->filters['buscar'] ?? '') !== '', function ($query) {
                $query->where('nombre', 'like', "%{$this->filters['buscar']}%");
            })
            ->when(!empty($this->filters['anio']), function ($query) {
                $query->where('anio', $this->filters['anio']);
            })
            ->when(!empty($this->filters['cuotaId']), function ($query) {
                $query->whereHas('cuotas', function ($q) {
                    $q->where('cuotas.id', $this->filters['cuotaId']);
                });
            })
            ->orderBy($this->filters['orden'], $this->filters['direccion']);
    }

    //Definimos las columnas que tendrá el Excel
    public function headings(): array
    {
        return [
            'Apellido y nombres',
            'DNI',
            'Año',
            'Cuotas Asignadas'
        ];
    }

    //Mapeamos los datos de cada Cadete.
    //$Cadete ya trae cargadas sus cuotas al Eager Loading (with)
    public function map($Cadete): array
    {
        //Transformamos la colección de cuotas a un string separado por comas
        $cuotasString = $Cadete->cuotas->pluck('periodo')->implode(', ');
        $nombreCompleto = $Cadete->apellido . " " . $Cadete->nombre;

        return [
            $nombreCompleto,
            $Cadete->dni,
            $Cadete->anio,
            $cuotasString,
        ];
    }

    public function styles(Worksheet $sheet): array
    {
        return [
            1 => [
                'font' => [
                    'bold' => true
                ],
                'alignment' => [
                    'horizontal' => Alignment::HORIZONTAL_CENTER
                ]
            ],
        ];
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event) {
                $sheet = $event->sheet->getDelegate();

                // Obtener la última fila con datos
                $highestRow = $sheet->getHighestRow();

                // Rango total de la tabla (desde la columna A, fila 1, hasta la D y la última fila)
                $tablaRange = "A1:D{$highestRow}";

                // Aplicar bordes a toda la tabla
                $sheet->getStyle($tablaRange)->applyFromArray([
                    'borders' => [
                        'allBorders' => [
                            'borderStyle' => Border::BORDER_THIN, // Línea fina
                            'color' => ['argb' => '000000'],
                        ],
                    ],
                ]);
            },
        ];
    }
}
