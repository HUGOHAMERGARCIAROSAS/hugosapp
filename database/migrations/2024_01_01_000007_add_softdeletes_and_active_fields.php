<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Soft delete + active en users
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('active')->default(true)->after('remember_token');
            $table->softDeletes();
        });

        // Soft delete en el resto de tablas
        foreach (['categories', 'transactions', 'recurring_payments', 'tasks', 'wishlist_items'] as $table) {
            Schema::table($table, function (Blueprint $table) {
                $table->softDeletes();
            });
        }
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('active');
            $table->dropSoftDeletes();
        });

        foreach (['categories', 'transactions', 'recurring_payments', 'tasks', 'wishlist_items'] as $table) {
            Schema::table($table, function (Blueprint $table) {
                $table->dropSoftDeletes();
            });
        }
    }
};
