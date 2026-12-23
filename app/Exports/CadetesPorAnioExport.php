<?php

namespace App\Exports;

use App\Models\Cadete;
use App\Models\Cuota;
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
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use Illuminate\Database\Eloquent\Collection;

class CadetesPorAnioExport implements
    FromQuery,
    WithMapping,
    WithEvents,
    WithTitle,
    WithCustomStartCell
{
    private int $contador = 0;
    private Collection $montoCuotas;
    private int $anioCalendario;

    public function __construct(
        private int $anio,
        private array $filters = [],
    ) {
        $this->anioCalendario = (int) ($this->filters['anio_calendario'] ?? now()->year);
        $this->montoCuotas = Cuota::where('anio_cursado', $anio)
            ->where('anio', $this->anioCalendario)
            ->orderBy('mes')
            ->get()
            ->keyBy('id');
    }

    public function title(): string
    {
        return "CAD-{$this->anio}";
    }

    public function startCell(): string
    {
        return 'A6';
    }

    public function query(): Builder
    {
        $cadetes = Cadete::with([
            'estado',
            'cuotasCadete'
            => function ($query) {
                $query->whereHas('cuota', function ($query) {
                    $query->where('anio_cursado', $this->anio)
                        ->where('anio', $this->anioCalendario);
                });
            },
            'cuotasCadete.estado',
            'cuotasCadete.cuota',
        ])
            ->where('anio', $this->anio)
            ->when($this->filters['soloInactivos'] ?? false, fn($query) => $query->onlyTrashed())
            ->when(
                filled($this->filters['dni']),
                fn($query) =>
                $query->where('dni', 'like', "{$this->filters['dni']}%")
            )
            ->when(
                filled($this->filters['apellido']),
                fn($query) =>
                $query->where('apellido', 'like', "%{$this->filters['apellido']}%")
            )
            ->when(
                filled($this->filters['nombre']),
                fn($query) =>
                $query->where('nombre', 'like', "%{$this->filters['nombre']}%")
            )
            ->when(filled($this->filters['situacionEconomica']), function ($query) {
                $condicion = function ($cuota) {
                    $cuota->whereHas(
                        'estado',
                        fn($e) =>
                        $e->where('nombre', 'Vencida')
                    )->whereHas('cuota', function ($q) {
                        $q->where('anio_cursado', $this->anio)
                            ->where('anio', $this->anioCalendario);
                    });
                };

                if ($this->filters['situacionEconomica'] === 'moroso') {
                    $query->whereHas('cuotasCadete', $condicion);
                } else {
                    $query->whereDoesntHave('cuotasCadete', $condicion);
                }
            })
            ->orderBy($this->filters['orden'], $this->filters['direccion']);

        return $cadetes;
    }

    public function map($cadete): array
    {
        $fila = [
            ++$this->contador,
            $cadete->apellido . ' ' . $cadete->nombre,
        ];

        $deudaAcumulada = 0;

        // Indexamos las cuotas por mes
        $cuotasPorMes = $cadete->cuotasCadete->keyBy(
            fn($registro) => $registro->cuota?->mes
        );

        // Siempre generamos las 12 columnas de cada mes
        for ($mes = 1; $mes <= 12; $mes++) {

            $registro = $cuotasPorMes->get($mes);

            $estado = $registro?->estado?->nombre ?? '';

            $monto = $registro?->monto ?? 0;

            $fila[] = $estado;

            if ($estado === 'Vencida') {
                $deudaAcumulada += $monto;
            }

            $fila[] = $deudaAcumulada === 0 ? '=0' : $deudaAcumulada;
        }

        return $fila;
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event) {
                $sheet = $event->sheet->getDelegate();
                $ultimaFila = $sheet->getHighestRow();
                $filaTotales = $ultimaFila + 1;

                // Título
                $sheet->setCellValue(
                    'A1',
                    "CADETES DE {$this->anio} AÑO 2026"
                );

                //Mergea celdas
                $sheet->mergeCells('A1:Z1');

                //Aplica estilos a la seccion de identificacion de los cadetes
                $this->styleNameSection($sheet, $ultimaFila);

                //Aplica estilos y valores a cada cuota de cada mes
                $this->styleMonths($sheet, $ultimaFila);

                // Aplica colores y alineación a los estados
                $this->styleStates($sheet, $ultimaFila);

                //Define el tamaño de las celdas del excel
                $sheet->getRowDimension(1)->setRowHeight(25);
                $sheet->getRowDimension(2)->setRowHeight(25);
                $sheet->getRowDimension(3)->setRowHeight(30);

                // Formato monetario para las columnas de deuda
                if ($ultimaFila >= 6) {
                    for ($col = 4; $col <= 26; $col += 2) {
                        $letra = Coordinate::stringFromColumnIndex($col);

                        $sheet->getStyle("{$letra}6:{$letra}{$filaTotales}")
                            ->getNumberFormat()
                            ->setFormatCode('"$" #,##0.00');

                        $sheet->setCellValue(
                            "{$letra}{$filaTotales}",
                            "=SUM({$letra}6:{$letra}{$ultimaFila})"
                        );
                    }
                }

                // Formato de la fila de totales
                $sheet->setCellValue("A{$filaTotales}", 'TOTAL DEUDA');

                $sheet->getStyle("A{$filaTotales}:Z{$filaTotales}")
                    ->applyFromArray([
                        'font' => [
                            'bold' => true,
                        ],
                        'fill' => [
                            'fillType' => Fill::FILL_SOLID,
                            'startColor' => [
                                'rgb' => 'D9EAF7',
                            ],
                        ],
                        'borders' => [
                            'top' => [
                                'borderStyle' => Border::BORDER_MEDIUM,
                            ],
                        ],
                    ]);

                for ($fila = 6; $fila <= $ultimaFila; $fila++) {
                    $sheet->getRowDimension($fila)->setRowHeight(20);
                }

                //Muestra siempre el encabezado de la tabla
                $sheet->freezePane('C6');
            },
        ];
    }

    private function styleStates(Worksheet $sheet, int $ultimaFila): void
    {
        $colores = [
            'Pagada' => [
                'fondo' => 'FFC6EFCE',
                'texto' => 'FF276738',
            ],
            'Pendiente' => [
                'fondo' => 'FFFFEB9C',
                'texto' => 'FF806000',
            ],
            'Vencida' => [
                'fondo' => 'FFFFC7CE',
                'texto' => 'FF9C0006',
            ],
        ];

        // Las columnas de estado son C, E, G... Y
        for ($col = 3; $col <= 25; $col += 2) {

            $letra = Coordinate::stringFromColumnIndex($col);

            for ($fila = 6; $fila <= $ultimaFila; $fila++) {

                $celda = "{$letra}{$fila}";
                $estado = $sheet->getCell($celda)->getValue();

                // Centrar el texto
                $sheet->getStyle($celda)
                    ->getAlignment()
                    ->setHorizontal(Alignment::HORIZONTAL_CENTER)
                    ->setVertical(Alignment::VERTICAL_CENTER);

                // Aplicar color según estado
                if (isset($colores[$estado])) {

                    $sheet->getStyle($celda)->applyFromArray([
                        'fill' => [
                            'fillType' => Fill::FILL_SOLID,
                            'startColor' => [
                                'argb' => $colores[$estado]['fondo'],
                            ],
                        ],
                        'font' => [
                            'color' => [
                                'argb' => $colores[$estado]['texto'],
                            ],
                        ],
                    ]);
                }
            }
        }
    }

    private function styleMonths(Worksheet $sheet, int $ultimaFila): void
    {
        $grupos = [
            ['ENERO', 'A90786'],
            ['FEBRERO', 'A90786'],
            ['MARZO', 'ED7D31'],
            ['ABRIL', 'ED7D31'],
            ['MAYO', '70AD47'],
            ['JUNIO', 'FFC000'],
            ['JULIO', 'FFC000'],
            ['AGOSTO', '7030A0'],
            ['SEPTIEMBRE', '0E93C2'],
            ['OCTUBRE', 'A5A5A5'],
            ['NOVIEMBRE', 'AD0F9A'],
            ['DICIEMBRE', 'B8B404'],
        ];

        $coloresDeuda = [
            'FFFEE2F8', // Enero/febrero
            'FFFEE2F8', // Enero/febrero
            'FFFCE4D6', // Marzo/abril
            'FFFCE4D6', // Marzo/abril
            'FFE2F0D9', // Mayo
            'FFFFF2CC', // Junio/julio
            'FFFFF2CC', // Junio/julio
            'FFE4DFEC', // Agosto
            'FFDDEBF7', // Septiembre
            'FFE7E6E6', // Octubre
            'FFF2D9EF', // Noviembre
            'FFFFFFCC', // Diciembre
        ];

        // Texto de los grupos
        $sheet->getStyle('C2:Z4')->applyFromArray([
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

        //Define el tamaño de las columnas de los meses
        for ($col = 3; $col <= 26; $col++) {
            $letra = Coordinate::stringFromColumnIndex($col);

            $esEstado = (($col - 3) % 2 === 0);

            $sheet->getColumnDimension($letra)->setWidth(
                $esEstado ? 14 : 18
            );
        }

        //Aplica estilo al encabezado de cada mes
        $columnaInicial = 3;

        foreach ($grupos as $i => [$nombre, $color]) {
            $inicio = Coordinate::stringFromColumnIndex($columnaInicial);
            $fin = Coordinate::stringFromColumnIndex($columnaInicial + 1);

            // Encabezado del mes
            $sheet->setCellValue("{$inicio}2", $nombre);
            $sheet->mergeCells("{$inicio}2:{$fin}2");

            // Monto de la cuota
            $monto = $this->montoCuotas->values()->get($i)?->monto ?? 0;

            $sheet->setCellValue(
                "{$inicio}3",
                'MONTO CUOTA: $' . number_format($monto, 2, ',', '.')
            );

            $sheet->mergeCells("{$inicio}3:{$fin}3");

            // Subencabezados
            $subencabezados = [
                'ESTADO',
                'DEUDA ACUMULADA',
            ];

            for ($j = 0; $j < 2; $j++) {
                $columna = Coordinate::stringFromColumnIndex(
                    $columnaInicial + $j
                );

                $sheet->setCellValue(
                    "{$columna}4",
                    $subencabezados[$j]
                );

                $sheet->mergeCells(
                    "{$columna}4:{$columna}5"
                );
            }

            // Estilos
            $sheet->getStyle("{$inicio}2:{$fin}4")->getFill()
                ->setFillType(Fill::FILL_SOLID);

            $sheet->getStyle("{$inicio}2:{$fin}4")->getFill()
                ->getStartColor()->setARGB("FF{$color}");

            $sheet->getStyle("{$inicio}2:{$fin}4")->getAlignment()
                ->setHorizontal(Alignment::HORIZONTAL_CENTER)
                ->setVertical(Alignment::VERTICAL_CENTER)
                ->setWrapText(true);

            $columnaInicial += 2;
        }

        //Aplica colores a la columna de deuda acumulada
        foreach ($coloresDeuda as $i => $color) {
            $columna = Coordinate::stringFromColumnIndex(4 + ($i * 2));

            $sheet->getStyle(
                "{$columna}5:{$columna}{$ultimaFila}"
            )->getFill()->setFillType(Fill::FILL_SOLID);

            $sheet->getStyle(
                "{$columna}5:{$columna}{$ultimaFila}"
            )->getFill()->getStartColor()->setARGB($color);
        }
    }

    private function styleNameSection(Worksheet $sheet, int $ultimaFila)
    {
        //Identificacion de cadetes
        $sheet->setCellValue('A2', 'APELLIDO Y NOMBRES');
        $sheet->mergeCells('A2:B5');

        $sheet->getStyle('A1:Z1')->applyFromArray([
            'font' => [
                'bold' => true,
                'size' => 14,
            ],
            'alignment' => [
                'horizontal' => Alignment::HORIZONTAL_CENTER,
                'vertical' => Alignment::VERTICAL_CENTER,
            ],
        ]);

        // Bordes del título
        $sheet->getStyle("A1:Z{$ultimaFila}")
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

        // Anchos
        $sheet->getColumnDimension('A')->setWidth(6);
        $sheet->getColumnDimension('B')->setWidth(37);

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
    }
}
