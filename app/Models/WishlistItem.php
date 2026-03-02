<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class WishlistItem extends Model
{
    use SoftDeletes;
    protected $fillable = [
        'user_id', 'category_id', 'name', 'description', 'estimated_price',
        'priority', 'url', 'image_url', 'status', 'purchased_at'
    ];

    protected $casts = [
        'estimated_price' => 'decimal:2',
        'purchased_at'    => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    public function markAsPurchased(): void
    {
        $this->update(['status' => 'purchased', 'purchased_at' => now()]);
    }

    public function isActive(): bool
    {
        return $this->active;
    }
}
