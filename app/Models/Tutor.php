<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Tutor extends Model
{
    use HasFactory, LogsActivity;

    protected $table = 'tutores';

    protected $fillable = [
        'dni',
        'apellido',
        'nombre',
        'email',
        'telefono',
        'direccion',
        'observaciones',
    ];

    public function cadetes()
    {
        return $this->hasMany(Cadete::class);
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
                'direccion',
                'observaciones',
            ])
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs()
            ->useLogName('contable');
    }
}
