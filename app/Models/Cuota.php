<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Cuota extends Model
{
    use HasFactory;
    use LogsActivity;

    protected $table = 'cuotas';

    protected $fillable = [
        'monto',
        'mes',
        'anio',
        'anio_cursado',
        'fecha_vencimiento',
        'desactivado',
    ];

    public function cadetes()
    {
        return $this->belongsToMany(Cadete::class, 'cuota_cadete')
            ->withPivot('estado_id', 'fecha_pago')
            ->withTimestamps();
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly([
                'monto',
                'mes',
                'anio',
                'anio_cursado',
                'fecha_vencimiento',
                'desactivado',
            ])
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs()
            ->useLogName('contable');
    }
    
    protected function casts(): array
    {
        return [
            'fecha_vencimiento' => 'date',
        ];
    }

}
