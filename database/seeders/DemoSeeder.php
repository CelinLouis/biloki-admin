<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DemoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::factory()->count(20)->create()->each(function (Product $product){
            $product->recordStockMovement(
                type: 'in',quantity: fake()->numberBetween(0, 100),reason: 'Stock initial (creation produit)'
            );
        });
    }
}
