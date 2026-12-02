<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tutor extends Model
{
    use HasFactory;
    protected $table = 'tutores';

    protected $fillable = [
        'dni',
        'apellido',
        'nombre',
        'email',
        'telefono',
        'direccion',
        'desactivado',
    ];

    public function cadetes()
    {
        return $this->hasMany(Cadete::class);
    }
}
