<?php

namespace App\Console\Commands;

use App\Mail\NotificacionCuotaVencida;
use App\Models\CuotaCadete;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class ProbarCorreoCuota extends Command
{
    protected $signature = 'correo:probar-vencida {cuota_cadete_id}';

    protected $description = 'Envía un correo de prueba por cuota vencida';

    public function handle(): void
    {
        $registro = CuotaCadete::with('cadete.tutor')->find($this->argument('cuota_cadete_id'));


        if (!$registro || !$registro->cadete?->tutor) {
            $this->error('No se encontró el registro de cuota o el tutor asociado.');
            return;
        }
        
        Mail::to($registro->cadete->tutor->email)
            ->send(new NotificacionCuotaVencida($registro));

        $this->info("Correo de prueba enviado a {$registro->cadete->tutor->email}.");
    }
}