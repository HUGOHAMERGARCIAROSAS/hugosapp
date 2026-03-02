<?php

namespace App\Http\Controllers;

use App\Models\RecurringPayment;
use App\Models\Task;
use App\Models\Transaction;
use App\Models\WishlistItem;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $userId = auth()->id();

        // Resumen financiero del mes actual
        $summary = [
            'income'  => Transaction::where('user_id', $userId)->incomes()->byMonth(now()->year, now()->month)->sum('amount'),
            'expense' => Transaction::where('user_id', $userId)->expenses()->byMonth(now()->year, now()->month)->sum('amount'),
        ];
        $summary['balance'] = $summary['income'] - $summary['expense'];

        // Tareas pendientes ordenadas por prioridad y fecha
        $pendingTasks = Task::whereHas('users', fn($q) => $q->where('users.id', $userId))
            ->where('status', 'pending')
            ->orderByRaw("FIELD(priority, 'high', 'medium', 'low')")
            ->orderBy('due_date')
            ->limit(5)
            ->get();

        // Pagos próximos a vencer
        $upcomingPayments = RecurringPayment::where('user_id', $userId)
            ->upcoming()
            ->orderBy('next_due_date')
            ->limit(5)
            ->get();

        // Conteo de wishlist pendiente
        $wishlistCount = WishlistItem::where('user_id', $userId)->where('status', 'pending')->count();

        return Inertia::render('Dashboard', compact('summary', 'pendingTasks', 'upcomingPayments', 'wishlistCount'));
    }
}