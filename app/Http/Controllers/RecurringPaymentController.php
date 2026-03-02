<?php

namespace App\Http\Controllers;

use App\Models\RecurringPayment;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RecurringPaymentController extends Controller
{
    public function index()
    {
        $payments = RecurringPayment::where('user_id', auth()->id())
            ->with('category')
            ->orderBy('next_due_date')
            ->get();

        return Inertia::render('RecurringPayments/Index', [
            'payments'   => $payments,
            'categories' => Category::where('user_id', auth()->id())->where('type', 'expense')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'                 => 'required|string|max:255',
            'amount'               => 'nullable|numeric|min:0',
            'frequency'            => 'required|in:daily,weekly,monthly,yearly,custom',
            'day_of_month'         => 'nullable|integer|min:1|max:31',
            'next_due_date'        => 'required|date',
            'reminder_days_before' => 'required|integer|min:1|max:30',
            'category_id'          => 'nullable|exists:categories,id',
            'notes'                => 'nullable|string',
        ]);

        auth()->user()->recurringPayments()->create($validated);

        return back()->with('success', 'Pago recurrente registrado.');
    }

    public function update(Request $request, RecurringPayment $recurringPayment)
    {
        $this->authorize('update', $recurringPayment);

        $validated = $request->validate([
            'name'                 => 'required|string|max:255',
            'amount'               => 'nullable|numeric|min:0',
            'frequency'            => 'required|in:daily,weekly,monthly,yearly,custom',
            'day_of_month'         => 'nullable|integer|min:1|max:31',
            'next_due_date'        => 'required|date',
            'reminder_days_before' => 'required|integer|min:1|max:30',
            'is_active'            => 'boolean',
            'category_id'          => 'nullable|exists:categories,id',
            'notes'                => 'nullable|string',
        ]);

        $recurringPayment->update($validated);

        return back()->with('success', 'Pago recurrente actualizado.');
    }

    public function destroy(RecurringPayment $recurringPayment)
    {
        $this->authorize('delete', $recurringPayment);
        $recurringPayment->delete();

        return back()->with('success', 'Pago recurrente eliminado.');
    }
}
