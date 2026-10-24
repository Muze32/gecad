<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cadete extends Model
{
    use HasFactory;

    protected $table = 'cadetes';

    protected $fillable = [
        'nombre',
        'apellido',
        'email',
        'email_tutor',
        'dni',
        'direccion',
        'telefono',
        'anio',
        'estado_id',
    ];

    public function cuotas()
    {
        return $this->belongsToMany(Cuota::class, 'cuota_cadete')
            ->withTimestamps();
    }
}
