<?php

namespace App\Exports;

use App\Models\Cadete;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithTitle;
use Maatwebsite\Excel\Concerns\WithCustomStartCell;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;

class CadetesPorAnioExport implements
    FromQuery,
    WithMapping,
    WithEvents,
    WithTitle,
    WithCustomStartCell
{
    private int $contador = 0;

    public function __construct(
        private int $anio,
        private array $filters = [],
    ) {}

    public function title(): string
    {
        return "CAD-{$this->anio}";
    }

    public function startCell(): string
    {
        return 'A5';
    }

    public function query(): Builder
    {
        // Reutilizamos la lógica de Eloquent sin ejecutar .get() o .paginate()
        return Cadete::with([
            'estado',
            'cuotasCadete'
            => function ($query) {
                $query->whereHas('cuota', function ($query) {
                    $query->where('anio_cursado', $this->anio)
                        ->where('anio', 2026);
                });
            },
            'cuotasCadete.estado',
            'cuotasCadete.cuota',
        ])
            ->where('anio', $this->anio)
            ->when(($this->filters['dni'] ?? '') !== '', function ($query) {
                $query->where('dni', 'like', "{$this->filters['dni']}%");
            })
            ->when(($this->filters['apellido'] ?? '') !== '', function ($query) {
                $query->where('apellido', 'like', "%{$this->filters['apellido']}%");
            })
            ->when(($this->filters['nombre'] ?? '') !== '', function ($query) {
                $query->where('nombre', 'like', "%{$this->filters['nombre']}%");
            })
            ->orderBy($this->filters['orden'], $this->filters['direccion']);
    }

    public function map($cadete): array
    {
        return [
            ++$this->contador,
            $cadete->apellido . ' ' . $cadete->nombre,
            ...array_fill(0, 27, null),
        ];
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event) {
                $sheet = $event->sheet->getDelegate();
                $ultimaFila = $sheet->getHighestRow();

                // Título
                $sheet->setCellValue(
                    'A1',
                    "CADETES DE {$this->anio} AÑO 2026"
                );
                $sheet->mergeCells('A1:AC1');

                // Identificación de cadetes
                $sheet->setCellValue('A2', '');
                $sheet->setCellValue('B2', 'APELLIDO Y NOMBRES');

                $sheet->mergeCells('A2:A4');
                $sheet->mergeCells('B2:B4');

                // Grupos de cuotas y sus colores
                $grupos = [
                    ['ENERO/FEBRERO', 'A90786'],
                    ['MARZO/ABRIL',   'ED7D31'],
                    ['MAYO',          '70AD47'],
                    ['JUNIO/JULIO',   'FFC000'],
                    ['AGOSTO',        '7030A0'],
                    ['SEPTIEMBRE',    '0E93C2'],
                    ['OCTUBRE',       'A5A5A5'],
                    ['NOVIEMBRE',     'AD0F9A'],
                    ['DICIEMBRE',     'B8B404'],
                ];

                $coloresDeuda = [
                    'FFFEE2F8', // Enero/febrero
                    'FFFCE4D6', // Marzo/abril
                    'FFE2F0D9', // Mayo
                    'FFFFF2CC', // Junio/julio
                    'FFE4DFEC', // Agosto
                    'FFDDEBF7', // Septiembre
                    'FFE7E6E6', // Octubre
                    'FFF2D9EF', // Noviembre
                    'FFFFFFCC', // Diciembre
                ];

                foreach ($coloresDeuda as $i => $color) {
                    $columna = Coordinate::stringFromColumnIndex(5 + ($i * 3));

                    $sheet->getStyle(
                        "{$columna}5:{$columna}{$ultimaFila}"
                    )->getFill()->setFillType(Fill::FILL_SOLID);

                    $sheet->getStyle(
                        "{$columna}5:{$columna}{$ultimaFila}"
                    )->getFill()->getStartColor()->setARGB($color);
                }

                $columnaInicial = 3;

                foreach ($grupos as [$nombre, $color]) {
                    $inicio = Coordinate::stringFromColumnIndex(
                        $columnaInicial
                    );

                    $fin = Coordinate::stringFromColumnIndex(
                        $columnaInicial + 2
                    );

                    // Encabezado agrupado
                    $sheet->setCellValue("{$inicio}2", $nombre);
                    $sheet->mergeCells("{$inicio}2:{$fin}2");

                    // Subencabezados
                    $subencabezados = [
                        'MONTO CUOTA',
                        'PAGADA',
                        'DEUDA ACUMULADA',
                    ];

                    for ($i = 0; $i < 3; $i++) {
                        $columna = Coordinate::stringFromColumnIndex(
                            $columnaInicial + $i
                        );

                        $sheet->setCellValue(
                            "{$columna}3",
                            $subencabezados[$i]
                        );

                        $sheet->mergeCells(
                            "{$columna}3:{$columna}4"
                        );

                        // Color del grupo
                        $sheet->getStyle(
                            "{$columna}2:{$columna}4"
                        )->getFill()->setFillType(
                            Fill::FILL_SOLID
                        );

                        $sheet->getStyle(
                            "{$columna}2:{$columna}4"
                        )->getFill()->getStartColor()->setARGB(
                            "FF{$color}"
                        );
                    }

                    // Aplicar el mismo color al encabezado combinado
                    $sheet->getStyle(
                        "{$inicio}2:{$fin}2"
                    )->getFill()->setFillType(
                        Fill::FILL_SOLID
                    );

                    $sheet->getStyle(
                        "{$inicio}2:{$fin}2"
                    )->getFill()->getStartColor()->setARGB(
                        "FF{$color}"
                    );

                    $columnaInicial += 3;
                }

                // Estilo del título
                $sheet->getStyle('A1:AC1')->applyFromArray([
                    'font' => [
                        'bold' => true,
                        'size' => 14,
                    ],
                    'alignment' => [
                        'horizontal' => Alignment::HORIZONTAL_CENTER,
                        'vertical' => Alignment::VERTICAL_CENTER,
                    ],
                ]);



                // Texto de los grupos
                $sheet->getStyle('C2:AC4')->applyFromArray([
                    'font' => [
                        'bold' => true,
                        'color' => [
                            'argb' => 'FFFFFFFF',
                        ],
                    ],
                    'alignment' => [
                        'horizontal' => Alignment::HORIZONTAL_CENTER,
                        'vertical' => Alignment::VERTICAL_CENTER,
                        'wrapText' => true,
                    ],
                    'borders' => [
                        'allBorders' => [
                            'borderStyle' => Border::BORDER_THIN,
                        ],
                    ],
                ]);

                // Bordes del título
                $sheet->getStyle('A1:AC1')->getBorders()
                    ->getAllBorders()
                    ->setBorderStyle(Border::BORDER_THIN);

                // Anchos
                $sheet->getColumnDimension('A')->setWidth(6);
                $sheet->getColumnDimension('B')->setWidth(37);

                for ($col = 3; $col <= 29; $col++) {
                    $letra = Coordinate::stringFromColumnIndex($col);

                    // Primera columna de cada grupo: monto
                    $esMonto = (($col - 3) % 3 === 0);

                    $sheet->getColumnDimension($letra)->setWidth(
                        $esMonto ? 14 : 12
                    );
                }

                $sheet->getRowDimension(1)->setRowHeight(25);
                $sheet->getRowDimension(2)->setRowHeight(30);
                $sheet->getRowDimension(3)->setRowHeight(30);

                $sheet->freezePane('C5');

                $sheet->getStyle("A5:A{$ultimaFila}")->applyFromArray([
                    'alignment' => [
                        'horizontal' => Alignment::HORIZONTAL_RIGHT,
                        'vertical' => Alignment::VERTICAL_CENTER,
                    ],
                    'fill' => [
                        'fillType' => Fill::FILL_SOLID,
                        'startColor' => ['argb' => 'FFD9D9D9'],
                    ],
                ]);

                $sheet->getColumnDimension('A')->setWidth(5);
                $sheet->getColumnDimension('B')->setWidth(48);

                for ($fila = 5; $fila <= $ultimaFila; $fila++) {
                    $sheet->getRowDimension($fila)->setRowHeight(20);
                }

                $sheet->getStyle("A1:AC{$ultimaFila}")
                    ->applyFromArray([
                        'borders' => [
                            'allBorders' => [
                                'borderStyle' => Border::BORDER_THIN,
                                'color' => [
                                    'argb' => 'FF000000',
                                ],
                            ],
                        ],
                    ]);

                $sheet->setCellValue('A2', 'APELLIDO Y NOMBRES');
                $sheet->mergeCells('A2:B4');

                $sheet->getStyle('A2:B4')->applyFromArray([
                    'font' => [
                        'bold' => true,
                        'color' => ['argb' => 'FF000000'],
                    ],
                    'alignment' => [
                        'horizontal' => Alignment::HORIZONTAL_CENTER,
                        'vertical' => Alignment::VERTICAL_CENTER,
                    ],
                    'fill' => [
                        'fillType' => Fill::FILL_SOLID,
                        'startColor' => ['argb' => 'FFADADAD'],
                    ],
                    'borders' => [
                        'outline' => [
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['argb' => 'FF000000'],
                        ],
                        'insideVertical' => [
                            'borderStyle' => Border::BORDER_NONE,
                        ],
                    ],
                ]);
            },
        ];
    }
}
