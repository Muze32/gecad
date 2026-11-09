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

/*
Route::middleware(['auth'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});
*/

Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

Route::get('/cadetes/export', [
    CadeteController::class,
    'export'
])->name('cadetes.export');

Route::put('/cadetes/{cadete}/generate', [
    CadeteController::class,
    'generate'
])->name('cadetes.generate');

Route::resource('cadetes', CadeteController::class);
Route::resource('roles', RoleController::class);
Route::resource('users', UserController::class);
Route::resource('tutores', TutorController::class);
Route::resource('cuotas', CuotaController::class);

// Exceptuamos create, show y edit
//porque se gestionan dinámicamente en el index con formularios reactivos en línea.
Route::resource('permissions', PermissionController::class)->except(['show', 'edit', 'create']);

Route::get('/cadetes/{cadete}/ficha', [CadeteController::class, 'ficha'])
    ->name('cadetes.ficha');

require __DIR__ . '/settings.php';
