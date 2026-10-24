<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CadeteController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::get('/cadetes/export', [
    CadeteController::class,
    'export'
])->name('cadetes.export');

Route::resource('cadetes', CadeteController::class);

Route::get('/cadetes/{cadete}/ficha', [CadeteController::class, 'ficha'])
    ->name('cadetes.ficha');

require __DIR__ . '/settings.php';
