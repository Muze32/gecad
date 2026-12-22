<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Tutor extends Model
{
    use HasFactory, LogsActivity, SoftDeletes;

    protected $table = 'tutores';

    protected $fillable = [
        'dni',
        'apellido',
        'nombre',
        'email',
        'telefono',
        'direccion',
        'observaciones',
        'desactivado',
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
                'desactivado',
            ])
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs()
            ->useLogName('contable');
    }
}
