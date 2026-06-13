<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use  HasFactory;

    protected $fillable = [
        'name', 'sku', 'description', 'price', 'quantity', 'status'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'quantity' => 'integer'
    ];

    public function stockMovements(): HasMany
    {
        return $this->hasMany(StockMovement::class)->latest();
    }

    public function recordStockMovement(
        string $type, int $quantity, ?string $reason = null, ?int $createdBy = null
    ): void
    {
        if ($quantity <= 0) {
            return;
        }

        $this->stockMovements()->create([
            'type' => $type,
            'quantity' => $quantity,
            'reason' => $reason,
            'created_by' => $createdBy
        ]);

        if ($type === 'in'){
            $this->increment('quantity', $quantity);
        } else {
            $this->decrement('quantity', min($quantity, $this->quantity));
        }

    }
}
