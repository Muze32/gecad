<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Cadete extends Model
{
    use HasFactory, LogsActivity, SoftDeletes;
    protected $table = 'cadetes';

    protected $appends = ['situacion_economica'];

    protected $fillable = [
        'dni',
        'apellido',
        'nombre',
        'email',
        'telefono',
        'direccion_cursado',
        'direccion_real',
        'anio',
        'observaciones',
        'estado_id',
        'tutor_id',
        'desactivado',
    ];

    public function cuotas()
    {
        return $this->belongsToMany(Cuota::class, 'cuota_cadete')
            ->withPivot('estado_id', 'fecha_pago')
            ->withTimestamps();
    }

    public function cuotasCadete()
    {
        return $this->hasMany(CuotaCadete::class);
    }

    public function estado()
    {
        return $this->belongsTo(EstadoCadete::class);
    }

    public function tutor()
    {
        return $this->belongsTo(Tutor::class);
    }

    public function getSituacionEconomicaAttribute(): string
    {
        if (array_key_exists('tiene_vencidas', $this->attributes)) {
            return $this->attributes['tiene_vencidas'] ? 'Moroso' : 'Al día';
        }

        $tieneVencidas = $this->cuotasCadete()
            ->whereHas('estado', fn ($query) => $query->where('nombre', 'Vencida'))
            ->exists();

        return $tieneVencidas ? 'Moroso' : 'Al día';
    }


    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly([
                'dni',
                'apellido',
                'nombre',
                'email',
                'telefono',
                'direccion_cursado',
                'direccion_real',
                'anio',
                'observaciones',
                'estado_id',
                'tutor_id',
                'desactivado',
            ])
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs()
            ->useLogName('contable');
    }
}
