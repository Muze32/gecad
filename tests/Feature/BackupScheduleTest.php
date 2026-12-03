<?php

use Illuminate\Console\Scheduling\Schedule;

test('el backup diario esta programado', function () {
    $this->artisan('schedule:list')->assertExitCode(0);

    $events = collect(app(Schedule::class)->events());

    expect($events->contains(fn ($event) => str_contains($event->command ?? '', 'backup:run')))->toBeTrue();
});

test('la configuracion de backup incluye la base de datos configurada y disco local', function () {
    expect(config('backup.backup.source.databases'))->toContain(env('DB_CONNECTION', 'mysql'));
    expect(config('backup.backup.destination.disks'))->toContain('local');
});
