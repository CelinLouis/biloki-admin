<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::resource('products', \App\Http\Controllers\ProductController::class);
    Route::post('products/{product}/stock-movements', [\App\Http\Controllers\StockMovementController::class, 'store'])
        ->name('products.stock-movements.store');
});

require __DIR__.'/settings.php';
