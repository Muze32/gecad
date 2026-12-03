<?php

namespace App\Mail;

use App\Models\CuotaCadete;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NotificacionActualizacionIPC extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(private CuotaCadete $registro, private float $ipc)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address('myemail@example.com', 'GECAD'),
            subject: 'Actualización de Cuota por IPC - GECAD',
        );
    }


    public function content(): Content
    {
        $cadete = $this->registro->cadete;
        $tutor  = $cadete->tutor;
        $cuota = $this->registro->cuota;

        return new Content(
            view: 'emails.cuotas.actualizada-ipc',
            with: [
                'data' => [
                    'tutor_nombre'      => $tutor->apellido . ', ' . $tutor->nombre,
                    'cadete_nombre'     => $cadete->apellido . ', ' . $cadete->nombre,
                    'concepto'          => 'Cuota Mensual - ' . $cuota->mes . '/' . $cuota->anio,
                    'fecha_vencimiento' => $cuota->fecha_vencimiento->format('d/m/Y'),
                    'porcentaje_ipc'    => number_format($this->ipc, 2, ',', '.') . '%',
                    'monto_original'    => number_format($cuota->monto, 2, ',', '.'),
                    'monto_actualizado' => number_format($this->registro->monto, 2, ',', '.'),
                ],
            ]
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
