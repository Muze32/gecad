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
        'periodo',
        'fecha_pendiente',
        'fecha_vencimiento',
    ];

    public function cadetes()
    {
        return $this->belongsToMany(Cadete::class, 'cuota_cadete')
            ->withTimestamps();
    }
}
