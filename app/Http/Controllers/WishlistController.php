<?php

namespace App\Http\Controllers;

use App\Models\WishlistItem;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WishlistController extends Controller
{
    public function index()
    {
        $items = WishlistItem::where('user_id', auth()->id())
            ->with('category')
            ->orderByRaw("FIELD(priority, 'high', 'medium', 'low')")
            ->orderBy('created_at')
            ->get();

        return Inertia::render('Wishlist/Index', [
            'items'      => $items,
            'categories' => Category::where('user_id', auth()->id())->where('type', 'wishlist')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'estimated_price' => 'nullable|numeric|min:0',
            'priority'        => 'in:low,medium,high',
            'url'             => 'nullable|url',
            'image_url'       => 'nullable|url',
            'category_id'     => 'nullable|exists:categories,id',
        ]);

        auth()->user()->wishlistItems()->create($validated);

        return back()->with('success', 'Ítem agregado a tu wishlist.');
    }

    public function update(Request $request, WishlistItem $wishlistItem)
    {
        $this->authorize('update', $wishlistItem);

        $validated = $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'estimated_price' => 'nullable|numeric|min:0',
            'priority'        => 'in:low,medium,high',
            'url'             => 'nullable|url',
            'image_url'       => 'nullable|url',
            'category_id'     => 'nullable|exists:categories,id',
        ]);

        $wishlistItem->update($validated);

        return back()->with('success', 'Ítem actualizado.');
    }

    public function markAsPurchased(WishlistItem $wishlistItem)
    {
        $this->authorize('update', $wishlistItem);
        $wishlistItem->markAsPurchased();

        return back()->with('success', '¡Compra registrada!');
    }

    public function destroy(WishlistItem $wishlistItem)
    {
        $this->authorize('delete', $wishlistItem);
        $wishlistItem->delete();

        return back()->with('success', 'Ítem eliminado.');
    }
}
