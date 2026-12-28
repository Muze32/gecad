<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HistorialIpc extends Model
{
    protected $table = 'historial_ipc';

    protected $fillable = [
        'anio',
        'mes',
        'porcentaje',
        'cuotas_actualizadas',
    ];
}
