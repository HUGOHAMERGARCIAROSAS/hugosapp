<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function index()
    {
        return Inertia::render('Categories/Index', [
            'categories' => Category::where('user_id', auth()->id())->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'  => 'required|string|max:255',
            'type'  => 'required|in:income,expense,task,wishlist',
            'color' => 'required|regex:/^#[0-9A-Fa-f]{6}$/',
            'icon'  => 'nullable|string|max:50',
        ]);

        auth()->user()->categories()->create($validated);

        return back()->with('success', 'Categoría creada.');
    }

    public function update(Request $request, Category $category)
    {
        $this->authorize('update', $category);

        $validated = $request->validate([
            'name'  => 'required|string|max:255',
            'type'  => 'required|in:income,expense,task,wishlist',
            'color' => 'required|regex:/^#[0-9A-Fa-f]{6}$/',
            'icon'  => 'nullable|string|max:50',
        ]);

        $category->update($validated);

        return back()->with('success', 'Categoría actualizada.');
    }

    public function destroy(Category $category)
    {
        $this->authorize('delete', $category);
        $category->delete();

        return back()->with('success', 'Categoría eliminada.');
    }
}
