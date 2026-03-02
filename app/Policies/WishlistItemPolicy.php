<?php

namespace App\Policies;

use App\Models\WishlistItem;
use App\Models\User;

class WishlistItemPolicy
{
    public function update(User $user, WishlistItem $wishlistItem): bool
    {
        return $user->id === $wishlistItem->user_id;
    }

    public function delete(User $user, WishlistItem $wishlistItem): bool
    {
        return $user->id === $wishlistItem->user_id;
    }
}
