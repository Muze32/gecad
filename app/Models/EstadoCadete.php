<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EstadoCadete extends Model
{
    use HasFactory;

    protected $table = 'estado_cadetes';

    protected $fillable = ['nombre'];

    public function cadetes()
    {
        return $this->hasMany(Cadete::class, 'estado_id');
    }
}
