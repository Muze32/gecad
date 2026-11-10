<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CuotaCadete extends Model
{
    protected $table = 'cuota_cadete';

    protected $fillable = [
        'cuota_id',
        'cadete_id',
        'estado_id',
        'fecha_pago',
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
}
