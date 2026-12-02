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
use PhpOffice\PhpSpreadsheet\Style\Fill;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class CadetesPlantillaExport implements FromArray, WithHeadings, WithColumnWidths, WithStyles, WithEvents
{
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
            'EMAIL_TUTOR',
            'TELEFONO',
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
            'A' => 15,
            'B' => 24,
            'C' => 24,
            'D' => 30,
            'E' => 30,
            'F' => 20,
            'G' => 10,
            'H' => 18,
            'I' => 16,
        ];
    }

    public function styles(Worksheet $sheet): array
    {
        return [
            1 => [
                'font' => [
                    'bold' => true,
                    'color' => ['rgb' => 'FFFFFF'],
                ],
                'fill' => [
                    'fillType' => Fill::FILL_SOLID,
                    'startColor' => ['rgb' => '4F46E5'],
                ],
            ],
        ];
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event): void {
                $estados = EstadoCadete::query()->pluck('nombre')->implode(',');
                if ($estados === '') {
                    return;
                }

                $sheet = $event->sheet->getDelegate();
                $validation = new DataValidation();
                $validation->setType(DataValidation::TYPE_LIST);
                $validation->setErrorStyle(DataValidation::STYLE_INFORMATION);
                $validation->setAllowBlank(true);
                $validation->setShowDropDown(true);
                $validation->setFormula1('"' . $estados . '"');

                for ($row = 2; $row <= 500; $row++) {
                    $sheet->getCell("H{$row}")->setDataValidation(clone $validation);
                }
            },
        ];
    }
}
