<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::create([
            'name'     => 'Hugo García',
            'email'    => 'hugo@hugosapp.com',
            'password' => Hash::make('password123'),
            'active'   => true,
        ]);

        // Categorías por defecto
        $categories = [
            // Ingresos
            ['name' => 'Sueldo',          'type' => 'income',   'color' => '#10b981', 'icon' => 'briefcase'],
            ['name' => 'Freelance',       'type' => 'income',   'color' => '#06b6d4', 'icon' => 'laptop'],
            ['name' => 'Otros ingresos',  'type' => 'income',   'color' => '#8b5cf6', 'icon' => 'plus-circle'],

            // Gastos
            ['name' => 'Alimentación',    'type' => 'expense',  'color' => '#f59e0b', 'icon' => 'shopping-cart'],
            ['name' => 'Transporte',      'type' => 'expense',  'color' => '#3b82f6', 'icon' => 'truck'],
            ['name' => 'Servicios',       'type' => 'expense',  'color' => '#ef4444', 'icon' => 'zap'],
            ['name' => 'Salud',           'type' => 'expense',  'color' => '#ec4899', 'icon' => 'heart'],
            ['name' => 'Educación',       'type' => 'expense',  'color' => '#6366f1', 'icon' => 'book'],
            ['name' => 'Entretenimiento', 'type' => 'expense',  'color' => '#f97316', 'icon' => 'smile'],

            // Tareas
            ['name' => 'Personal',        'type' => 'task',     'color' => '#8b5cf6', 'icon' => 'user'],
            ['name' => 'Trabajo',         'type' => 'task',     'color' => '#3b82f6', 'icon' => 'briefcase'],
            ['name' => 'Hogar',           'type' => 'task',     'color' => '#10b981', 'icon' => 'home'],

            // Wishlist
            ['name' => 'Tecnología',      'type' => 'wishlist', 'color' => '#6366f1', 'icon' => 'monitor'],
            ['name' => 'Ropa',            'type' => 'wishlist', 'color' => '#ec4899', 'icon' => 'tag'],
            ['name' => 'Hogar',           'type' => 'wishlist', 'color' => '#f59e0b', 'icon' => 'home'],
        ];

        foreach ($categories as $category) {
            $user->categories()->create($category);
        }

        $this->command->info("✅ Usuario creado: {$user->email} / password123");
        $this->command->warn("⚠️  Cambia la contraseña después de tu primer login.");
    }
}