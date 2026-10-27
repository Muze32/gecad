<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cadete extends Model
{
    use HasFactory;

    protected $table = 'cadetes';

    protected $fillable = [
        'dni',
        'apellido',
        'nombre',
        'email',
        'telefono',
        'direccion_cursado',
        'direccion_real',
        'anio',
        'estado_id',
        'tutor_id',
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
}
