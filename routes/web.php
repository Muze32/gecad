<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CadeteController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\TutorController;
use App\Http\Controllers\CuotaController;
use App\Http\Controllers\DashboardController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    //Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::resource('roles', RoleController::class);
    Route::resource('users', UserController::class);
    Route::resource('permissions', PermissionController::class)->except(['show', 'edit', 'create']);
    Route::get('/auditoria', [\App\Http\Controllers\AuditoriaController::class, 'index'])
    ->name('auditoria.index');
});

Route::middleware(['auth'])->group(function () {
    Route::get('/cadetes/export', [
        CadeteController::class,
        'export'
    ])->name('cadetes.export');

    Route::put('/cadetes/{cadete}/generate', [
        CadeteController::class,
        'generate'
    ])->name('cadetes.generate');

    Route::put('/cadetes/{cadete}/restore', [
        CadeteController::class,
        'restore'
    ])->name('cadetes.restore');

    Route::get('/tutores/plantilla', [TutorController::class, 'plantilla'])
        ->name('tutores.plantilla');

    Route::post('/tutores/import', [TutorController::class, 'import'])
        ->name('tutores.import');

    Route::get('/cadetes/plantilla', [CadeteController::class, 'plantilla'])
        ->name('cadetes.plantilla');

    Route::post('/cadetes/import', [CadeteController::class, 'import'])
        ->name('cadetes.import');

    Route::resource('cadetes', CadeteController::class);
    Route::resource('tutores', TutorController::class);
    Route::resource('cuotas', CuotaController::class);

    Route::get('/cadetes/{cadete}/ficha', [CadeteController::class, 'ficha'])
        ->name('cadetes.ficha');

    Route::get('/auditoria', [\App\Http\Controllers\AuditoriaController::class, 'index'])
        ->name('auditoria.index');

    Route::get('/auditoria/seguridad', [\App\Http\Controllers\AuditoriaController::class, 'seguridad'])
        ->name('auditoria.seguridad');
});


require __DIR__ . '/settings.php';
