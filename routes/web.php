<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CadeteController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::resource('cadetes', CadeteController::class);

require __DIR__.'/settings.php';
