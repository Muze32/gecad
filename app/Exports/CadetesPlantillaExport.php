<?php

namespace App\Exports;

use App\Models\EstadoCadete;
use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithColumnWidths;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Cell\DataValidation;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class CadetesPlantillaExport implements FromArray, WithHeadings, WithColumnWidths, WithStyles, WithEvents
{
    private const MAX_ROW = 500;

    /**
     * @return array<int, string>
     */
    public function headings(): array
    {
        return [
            'DNI',
            'APELLIDO',
            'NOMBRE',
            'EMAIL',
            'TELEFONO',
            'DIRECCION REAL',
            'DIRECCION CURSADO',
            'ANIO',
            'ESTADO',
            'DNI_TUTOR',
        ];
    }

    /**
     * @return array<int, array<int, string>>
     */
    public function array(): array
    {
        return [];
    }

    /**
     * @return array<string, int>
     */
    public function columnWidths(): array
    {
        return [
            'A' => 16,
            'B' => 24,
            'C' => 24,
            'D' => 32,
            'E' => 20,
            'F' => 34,
            'G' => 34,
            'H' => 11,
            'I' => 20,
            'J' => 16,
        ];
    }

    public function styles(Worksheet $sheet): array
    {
        return [
            1 => [
                'font' => [
                    'bold' => true,
                    'size' => 10,
                    'color' => ['rgb' => 'FFFFFF'],
                ],
                'fill' => [
                    'fillType' => Fill::FILL_SOLID,
                    'startColor' => ['rgb' => '0F172A'],
                ],
                'alignment' => [
                    'horizontal' => Alignment::HORIZONTAL_CENTER,
                    'vertical' => Alignment::VERTICAL_CENTER,
                ],
            ],
        ];
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event): void {
                $sheet = $event->sheet->getDelegate();
                $lastRow = self::MAX_ROW;

                $sheet->getDefaultRowDimension()->setRowHeight(22);
                $sheet->getRowDimension(1)->setRowHeight(28);
                $sheet->freezePane('A2');
                $sheet->setShowGridLines(true);

                $sheet->getStyle("A1:J{$lastRow}")->applyFromArray([
                    'font' => [
                        'name' => 'Calibri',
                        'size' => 10,
                        'color' => ['rgb' => '1E293B'],
                    ],
                    'borders' => [
                        'allBorders' => [
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['rgb' => 'CBD5E1'],
                        ],
                    ],
                    'alignment' => [
                        'vertical' => Alignment::VERTICAL_CENTER,
                    ],
                ]);

                $sheet->getStyle("A1:J1")->applyFromArray([
                    'font' => [
                        'bold' => true,
                        'size' => 10,
                        'color' => ['rgb' => 'FFFFFF'],
                    ],
                    'borders' => [
                        'allBorders' => [
                            'borderStyle' => Border::BORDER_THIN,
                            'color' => ['rgb' => '334155'],
                        ],
                        'bottom' => [
                            'borderStyle' => Border::BORDER_MEDIUM,
                            'color' => ['rgb' => '4F46E5'],
                        ],
                    ],
                ]);

                $centeredColumns = ['A', 'E', 'H', 'J'];
                foreach ($centeredColumns as $col) {
                    $sheet->getStyle("{$col}2:{$col}{$lastRow}")
                        ->getAlignment()
                        ->setHorizontal(Alignment::HORIZONTAL_CENTER);
                }

                $leftColumns = ['B', 'C', 'D', 'F', 'G', 'I'];
                foreach ($leftColumns as $col) {
                    $sheet->getStyle("{$col}2:{$col}{$lastRow}")
                        ->getAlignment()
                        ->setHorizontal(Alignment::HORIZONTAL_LEFT);
                }

                $anioValidation = new DataValidation();
                $anioValidation->setType(DataValidation::TYPE_LIST);
                $anioValidation->setErrorStyle(DataValidation::STYLE_INFORMATION);
                $anioValidation->setAllowBlank(true);
                $anioValidation->setShowDropDown(true);
                $anioValidation->setFormula1('"1,2,3"');

                for ($row = 2; $row <= $lastRow; $row++) {
                    $sheet->getCell("H{$row}")->setDataValidation(clone $anioValidation);
                }

                $estados = EstadoCadete::query()->pluck('nombre')->implode(',');
                if ($estados !== '') {
                    $estadoValidation = new DataValidation();
                    $estadoValidation->setType(DataValidation::TYPE_LIST);
                    $estadoValidation->setErrorStyle(DataValidation::STYLE_INFORMATION);
                    $estadoValidation->setAllowBlank(true);
                    $estadoValidation->setShowDropDown(true);
                    $estadoValidation->setFormula1('"' . $estados . '"');

                    for ($row = 2; $row <= $lastRow; $row++) {
                        $sheet->getCell("I{$row}")->setDataValidation(clone $estadoValidation);
                    }
                }
            },
        ];
    }
}