<?php

namespace App\Mail;

use App\Models\Cadete;
use App\Models\Cuota;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NotificacionCuotaVencida extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Cadete $cadete,
        public Cuota $cuota,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Notificación de cuota vencida'
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.cuotas.vencida'
        );
    }
}