<?php

namespace App\Mail;

use App\Models\Cadete;
use App\Models\Cuota;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Carbon\Carbon;

class NotificacionCuotaVencida extends Mailable
{
    use Queueable, SerializesModels;

    public array $data;

    public function __construct(
        public Cadete $cadete,
        public Cuota $cuota,
    ) {
        $fecha = Carbon::parse($cuota->fecha_vencimiento);

        $this->data = [
            'cadete_nombre' => $cadete->nombre . ' ' . $cadete->apellido,

            'concepto' => 'Cuota de ' .
                $fecha->locale('es')->translatedFormat('F Y') .
                ' - Año de cursado ' . $cuota->anio_cursado,

            'fecha_vencimiento' => $fecha->format('d/m/Y'),

            'monto' => number_format(
                $cuota->monto,
                2,
                ',',
                '.'
            ),
        ];
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Notificación de cuota vencida'
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.cadetes.vencida'
        );
    }
}