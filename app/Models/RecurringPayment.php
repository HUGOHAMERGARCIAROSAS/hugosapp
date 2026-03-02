<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class RecurringPayment extends Model
{

    use SoftDeletes;
    protected $fillable = [
        'user_id', 'category_id', 'name', 'amount', 'frequency',
        'day_of_month', 'next_due_date', 'reminder_days_before', 'is_active', 'notes'
    ];

    protected $casts = [
        'next_due_date' => 'date',
        'is_active'     => 'boolean',
        'amount'        => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    // Retorna los pagos próximos a vencer según reminder_days_before
    public function scopeUpcoming($query)
    {
        return $query->where('is_active', true)
                     ->whereRaw('next_due_date <= DATE_ADD(CURDATE(), INTERVAL reminder_days_before DAY)');
    }

    // Avanza next_due_date según la frecuencia
    public function advanceDueDate(): void
    {
        $this->next_due_date = match ($this->frequency) {
            'daily'   => $this->next_due_date->addDay(),
            'weekly'  => $this->next_due_date->addWeek(),
            'monthly' => $this->next_due_date->addMonth(),
            'yearly'  => $this->next_due_date->addYear(),
            default   => $this->next_due_date,
        };
        $this->save();
    }

    public function isActive(): bool
    {
        return $this->active;
    }
}
