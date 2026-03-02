<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Task extends Model
{

    use SoftDeletes;
    protected $fillable = [
        'created_by', 'category_id', 'title', 'description',
        'status', 'priority', 'due_date', 'reminder_at', 'completed_at'
    ];

    protected $casts = [
        'due_date'     => 'date',
        'reminder_at'  => 'datetime',
        'completed_at' => 'datetime',
    ];

    // Relación con el creador
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    // Relación many-to-many con usuarios (compartida)
    public function users()
    {
        return $this->belongsToMany(User::class, 'task_user')
                    ->withPivot('role', 'notified', 'accepted_at')
                    ->withTimestamps();
    }

    public function collaborators()
    {
        return $this->users()->wherePivot('role', 'collaborator');
    }

    // Scopes
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    public function scopeWithReminder($query)
    {
        return $query->whereNotNull('reminder_at')
                     ->where('reminder_at', '<=', now())
                     ->where('status', '!=', 'done');
    }

    // Marcar como completada
    public function markAsDone(): void
    {
        $this->update(['status' => 'done', 'completed_at' => now()]);
    }

    public function isActive(): bool
    {
        return $this->active;
    }
}
