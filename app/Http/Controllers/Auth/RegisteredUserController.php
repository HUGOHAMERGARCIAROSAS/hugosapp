<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|string|email|max:255|unique:users',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'active'   => true,
        ]);

        // Categorías por defecto para el nuevo usuario
        $this->createDefaultCategories($user);

        event(new Registered($user));

        Auth::login($user);

        return redirect()->route('dashboard');
    }

    private function createDefaultCategories(User $user): void
    {
        $categories = [
            // Ingresos
            ['name' => 'Sueldo',        'type' => 'income',   'color' => '#10b981', 'icon' => 'briefcase'],
            ['name' => 'Freelance',     'type' => 'income',   'color' => '#06b6d4', 'icon' => 'laptop'],
            ['name' => 'Otros ingresos','type' => 'income',   'color' => '#8b5cf6', 'icon' => 'plus-circle'],

            // Gastos
            ['name' => 'Alimentación', 'type' => 'expense',  'color' => '#f59e0b', 'icon' => 'shopping-cart'],
            ['name' => 'Transporte',   'type' => 'expense',  'color' => '#3b82f6', 'icon' => 'truck'],
            ['name' => 'Servicios',    'type' => 'expense',  'color' => '#ef4444', 'icon' => 'zap'],
            ['name' => 'Salud',        'type' => 'expense',  'color' => '#ec4899', 'icon' => 'heart'],
            ['name' => 'Educación',    'type' => 'expense',  'color' => '#6366f1', 'icon' => 'book'],
            ['name' => 'Entretenimiento','type' => 'expense', 'color' => '#f97316', 'icon' => 'smile'],

            // Tareas
            ['name' => 'Personal',     'type' => 'task',     'color' => '#8b5cf6', 'icon' => 'user'],
            ['name' => 'Trabajo',      'type' => 'task',     'color' => '#3b82f6', 'icon' => 'briefcase'],
            ['name' => 'Hogar',        'type' => 'task',     'color' => '#10b981', 'icon' => 'home'],

            // Wishlist
            ['name' => 'Tecnología',   'type' => 'wishlist', 'color' => '#6366f1', 'icon' => 'monitor'],
            ['name' => 'Ropa',         'type' => 'wishlist', 'color' => '#ec4899', 'icon' => 'tag'],
            ['name' => 'Hogar',        'type' => 'wishlist', 'color' => '#f59e0b', 'icon' => 'home'],
        ];

        foreach ($categories as $category) {
            $user->categories()->create($category);
        }
    }
}