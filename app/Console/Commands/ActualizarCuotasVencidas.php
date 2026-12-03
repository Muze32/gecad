<?php

namespace App\Console\Commands;

use App\Mail\NotificacionCuotaVencida;
use App\Models\EstadoCuota;
use App\Models\CuotaCadete;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

class ActualizarCuotasVencidas extends Command
{
    protected $signature = 'cuotas:actualizar-vencidas';

    protected $description = 'Actualiza las cuotas vencidas y notifica a los cadetes';

    public function handle(): void
    {
        $idPendiente = EstadoCuota::where('nombre', 'Pendiente')->value('id');
        $idVencida = EstadoCuota::where('nombre', 'Vencida')->value('id');

        if (!$idPendiente || !$idVencida) {
            $this->error('No se encontraron los estados necesarios.');
            return;
        }

        // 1. Actualizar cuotas vencidas
        $cantidad = DB::table('cuota_cadete')
            ->join('cuotas', 'cuota_cadete.cuota_id', '=', 'cuotas.id')
            ->where('cuota_cadete.estado_id', $idPendiente)
            ->whereDate('cuotas.fecha_vencimiento', '<', today())
            ->update([
                'cuota_cadete.estado_id' => $idVencida,
                'cuota_cadete.updated_at' => now(),
            ]);

        $this->info("Se actualizaron {$cantidad} cuotas a estado Vencida.");

        // 2. Buscar cuotas vencidas que todavía no fueron notificadas
        /** @var \Illuminate\Database\Eloquent\Collection<int, \App\Models\CuotaCadete> $registros */
        $registros = CuotaCadete::query()
            ->with(['cadete', 'cuota'])
            ->where('estado_id', $idVencida)
            ->whereNull('notificada_at')
            ->get();

        // 3. Enviar correos
        foreach ($registros as $registro) {

            if (!$registro->cadete || !$registro->cadete->tutor) {
                continue;
            }

            $tutor = $registro->cadete->tutor;
            $registro->cadete->actualizarEstado();
            
            try {
                Mail::to($tutor->email)
                    ->send(new NotificacionCuotaVencida(
                        $registro,
                    ));

                // 4. Registrar cuándo se notificó
                $registro->update([
                    'notificada_at' => now(),
                ]);

                $this->info("Notificación enviada al tutor {$tutor->apellido}.");

            } catch (\Throwable $e) {
                $this->error("Error al notificar al tutor {$tutor->apellido}: {$e->getMessage()}");
            }
        }
    }
}