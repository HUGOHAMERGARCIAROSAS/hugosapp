<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $transactions = Transaction::where('user_id', auth()->id())
            ->with('category')
            ->when($request->type, fn($q) => $q->where('type', $request->type))
            ->when($request->month, fn($q) => $q->byMonth(now()->year, $request->month))
            ->latest('date')
            ->paginate(20);

        $summary = [
            'income'  => Transaction::where('user_id', auth()->id())->incomes()->byMonth(now()->year, now()->month)->sum('amount'),
            'expense' => Transaction::where('user_id', auth()->id())->expenses()->byMonth(now()->year, now()->month)->sum('amount'),
        ];
        $summary['balance'] = $summary['income'] - $summary['expense'];

        return Inertia::render('Transactions/Index', [
            'transactions' => $transactions,
            'summary'      => $summary,
            'categories'   => Category::where('user_id', auth()->id())->whereIn('type', ['income', 'expense'])->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type'        => 'required|in:income,expense',
            'amount'      => 'required|numeric|min:0.01',
            'description' => 'required|string|max:255',
            'date'        => 'required|date',
            'category_id' => 'nullable|exists:categories,id',
            'notes'       => 'nullable|string',
        ]);

        auth()->user()->transactions()->create($validated);

        return back()->with('success', 'Transacción registrada.');
    }

    public function update(Request $request, Transaction $transaction)
    {
        $this->authorize('update', $transaction);

        $validated = $request->validate([
            'type'        => 'required|in:income,expense',
            'amount'      => 'required|numeric|min:0.01',
            'description' => 'required|string|max:255',
            'date'        => 'required|date',
            'category_id' => 'nullable|exists:categories,id',
            'notes'       => 'nullable|string',
        ]);

        $transaction->update($validated);

        return back()->with('success', 'Transacción actualizada.');
    }

    public function destroy(Transaction $transaction)
    {
        $this->authorize('delete', $transaction);
        $transaction->delete();

        return back()->with('success', 'Transacción eliminada.');
    }
}
