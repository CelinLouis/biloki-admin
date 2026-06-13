<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStockMovementRequest;
use App\Models\Product;
use Illuminate\Http\Request;

class StockMovementController extends Controller
{
    public function store(StoreStockMovementRequest $request, Product $product)
    {
        $data = $request->validated();

        $product->recordStockMovement(
            type: $data['type'],
            quantity: $data['quantity'],
            reason: $data['reason'],
            createdBy: $request->user()?->id,
        );

        return back()->with('success', 'Mouvement de stock enregistrer.');
    }
}
