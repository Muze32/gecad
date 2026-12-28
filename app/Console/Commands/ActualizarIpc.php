<?php

namespace App\Console\Commands;

use App\Mail\NotificacionActualizacionIPC;
use App\Models\CuotaCadete;
use App\Models\EstadoCuota;
use App\Models\HistorialIpc;
use App\Services\IndecService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class ActualizarIpc extends Command
{
    protected $signature = 'cuotas:actualizar-ipc';
    protected $description = 'Actualiza el monto de las cuotas vencidas mediante el IPC nacional';

    public function handle(IndecService $indec): int
    {
        $anioActual = now()->year;
        $mesActual = now()->month;

        if (HistorialIpc::where('anio', $anioActual)->where('mes', $mesActual)->exists()) {
            $this->warn("El IPC para {$mesActual}/{$anioActual} ya fue aplicado anteriormente.");
            return self::SUCCESS;
        }

        $ipc = $indec->obtenerIPC()['valor'] ?? null;

        if (!$ipc) {
            $this->error('No se posee IPC del mes actual');
            return self::FAILURE;
        }

        $idVencida = EstadoCuota::where('nombre', 'Vencida')->value('id');

        if (!$idVencida) {
            $this->error('No se encontro el estado de cuota vencida');
            return self::FAILURE;
        }

        $cuotasVencidas = CuotaCadete::with(['cadete.tutor', 'cuota'])
            ->where('estado_id', $idVencida)
            ->get();

        if ($cuotasVencidas->isEmpty()) {
            $this->info('No hay cuotas vencidas para actualizar.');
            return self::SUCCESS;
        }

        foreach ($cuotasVencidas as $registro) {
            $registro->monto = round($registro->monto * (1 + ($ipc / 100)), 2);
            $registro->save();

            $tutor = $registro->cadete?->tutor;

            if (!$tutor || !$tutor->email) {
                $this->warn("Registro #{$registro->id} actualizado, pero sin tutor o email válido para notificar.");
                continue;
            }

            try {
                Mail::to($tutor->email)
                    ->send(new NotificacionActualizacionIPC($registro, (float) $ipc));

                $this->info("Notificación enviada al tutor {$tutor->apellido}.");
            } catch (\Throwable $e) {
                $this->error("Error al notificar al tutor {$tutor->apellido}: {$e->getMessage()}");
            }
        }

        HistorialIpc::create([
            'anio' => $anioActual,
            'mes' => $mesActual,
            'porcentaje' => $ipc,
            'cuotas_actualizadas' => $cuotasVencidas->count(),
        ]);

        return self::SUCCESS;
    }
}