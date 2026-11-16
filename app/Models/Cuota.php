<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cuota extends Model
{
    use HasFactory;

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
}
