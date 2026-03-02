<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\RecurringPaymentController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\WishlistController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\NotificationController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn() => redirect()->route('dashboard'));

Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard', DashboardController::class)->name('dashboard');

    // Categorías
    Route::resource('categories', CategoryController::class)->except(['show', 'create', 'edit']);

    // Transacciones (gastos e ingresos)
    Route::resource('transactions', TransactionController::class)->except(['show', 'create', 'edit']);

    // Pagos recurrentes
    Route::resource('recurring-payments', RecurringPaymentController::class)->except(['show', 'create', 'edit']);

    // Tareas
    Route::resource('tasks', TaskController::class)->except(['show', 'create', 'edit']);

    // Wishlist
    Route::resource('wishlist', WishlistController::class)->except(['show', 'create', 'edit']);
    Route::patch('wishlist/{wishlistItem}/purchased', [WishlistController::class, 'markAsPurchased'])->name('wishlist.purchased');


    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile/info', [ProfileController::class, 'updateInfo'])->name('profile.info');
    Route::patch('/profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password');
    Route::post('/profile/avatar', [ProfileController::class, 'updateAvatar'])->name('profile.avatar');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::post('/notifications/{id}/read', [NotificationController::class, 'markAsRead'])->name('notifications.read');
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllRead'])->name('notifications.read-all');
});

require __DIR__ . '/auth.php';
