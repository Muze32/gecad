<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::command('cuotas:actualizar-vencidas')
    ->dailyAt('09:00')
    ->withoutOverlapping();

Schedule::command('cuotas:actualizar-ipc')
    ->monthlyOn(16, '09:00')
    ->withoutOverlapping();

Schedule::command('backup:run')
    ->dailyAt('02:00')
    ->withoutOverlapping();