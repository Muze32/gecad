<?php

namespace App\Console\Commands;

use App\Mail\NotificacionActualizacionIPC;
use App\Models\CuotaCadete;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class ProbarCorreoIpc extends Command
{
    protected $signature = 'correo:probar-ipc {cuota_cadete_id} {ipc=2.7}';

    protected $description = 'Envía un correo de prueba de actualización por IPC';

    public function handle(): void
    {
        $registro = CuotaCadete::with('cadete.tutor')->find($this->argument('cuota_cadete_id'));
        $ipc = (float) $this->argument('ipc');

        if (!$registro || !$registro->cadete?->tutor) {
            $this->error('No se encontró el registro de cuota o el tutor asociado.');
            return;
        }

        $registro->monto = $registro->monto * (1 + ($ipc / 100));

        Mail::to($registro->cadete->tutor->email)
            ->send(new NotificacionActualizacionIPC($registro, $ipc));

        $this->info("Correo de prueba enviado a {$registro->cadete->tutor->email}.");
    }
}