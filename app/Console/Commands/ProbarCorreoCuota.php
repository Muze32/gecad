<?php

namespace App\Console\Commands;

use App\Mail\NotificacionCuotaVencida;
use App\Models\Cadete;
use App\Models\Cuota;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class ProbarCorreoCuota extends Command
{
    protected $signature = 'correo:probar {cadete_id} {cuota_id}';

    protected $description = 'Envía un correo de prueba por cuota vencida';

    public function handle(): void
    {
        $cadete = Cadete::find($this->argument('cadete_id'));
        $cuota = Cuota::find($this->argument('cuota_id'));

        if (!$cadete || !$cuota) {
            $this->error('No se encontró el cadete o la cuota.');
            return;
        }
        
        Mail::to($cadete->email)
            ->send(new NotificacionCuotaVencida($cadete, $cuota));

        $this->info('Correo de prueba enviado.');
    }
}