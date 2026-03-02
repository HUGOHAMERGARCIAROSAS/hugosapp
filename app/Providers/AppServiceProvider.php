<?php

namespace App\Providers;

use App\Models\Category;
use App\Models\RecurringPayment;
use App\Models\Task;
use App\Models\Transaction;
use App\Models\WishlistItem;
use App\Policies\CategoryPolicy;
use App\Policies\RecurringPaymentPolicy;
use App\Policies\TaskPolicy;
use App\Policies\TransactionPolicy;
use App\Policies\WishlistItemPolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Gate::policy(Transaction::class,      TransactionPolicy::class);
        Gate::policy(RecurringPayment::class, RecurringPaymentPolicy::class);
        Gate::policy(Task::class,             TaskPolicy::class);
        Gate::policy(WishlistItem::class,     WishlistItemPolicy::class);
        Gate::policy(Category::class,         CategoryPolicy::class);
    }
}