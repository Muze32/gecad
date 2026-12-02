<?php

namespace App\Console\Commands;

use App\Mail\NotificacionActualizacionIPC;
use App\Models\CuotaCadete;
use App\Models\EstadoCuota;
use App\Services\IndecService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

#[Signature('app:cuotas:actualizar-ipc')]
#[Description('Command description')]
class ActualizarIpc extends Command
{

    protected $signature = 'cuotas:actualizar-ipc';
    protected $description = 'Actualiza el monto de las cuotas vencidas mediante el IPC nacional';

    /**
     * Execute the console command.
     */
    public function handle(IndecService $indec)
    {
        $ipc = $indec->obtenerIPC()['valor'];

        $idVencida = EstadoCuota::where('nombre', 'Vencida')->value('id');

        if (!$idVencida) {
            $this->error('No se encontro el estado de cuota vencida');
            return;
        } else if (!$ipc) {
            $this->error('No se posee IPC del mes actual');
            return;
        }

        $cuotasVencidas = CuotaCadete::where('estado_id', $idVencida);

        foreach ($cuotasVencidas as $registro) {
            $registro->monto *= $ipc;
            $tutor = $registro->cadete->tutor;

            try {
                Mail::to($tutor->email)
                    ->send(new NotificacionActualizacionIPC(
                        $registro,
                        $ipc,
                    ));

                $this->info("Notificación enviada al tutor {$tutor->apellido}.");

            } catch (\Throwable $e) {
                $this->error("Error al notificar al tutor {$tutor->apellido}: {$e->getMessage()}");
            }
        }
    }
}
