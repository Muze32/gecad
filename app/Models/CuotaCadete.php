<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class CuotaCadete extends Model
{
    protected $table = 'cuota_cadete';
    use LogsActivity;

    protected $fillable = [
        'cuota_id',
        'cadete_id',
        'estado_id',
        'monto',
        'fecha_pago',
        'notificada_at',
    ];

    public function estado()
    {
        return $this->belongsTo(EstadoCuota::class, 'estado_id');
    }

    public function cuota()
    {
        return $this->belongsTo(Cuota::class);
    }

    public function cadete()
    {
        return $this->belongsTo(Cadete::class);
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly([
                'cuota_id',
                'cadete_id',
                'estado_id',
                'monto',
                'fecha_pago',
                'notificada_at',
            ])
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs()
            ->useLogName('contable');
    }
}
