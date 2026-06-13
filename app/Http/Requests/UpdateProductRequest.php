<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }


    public function rules(): array
    {
        return [
            'name' => ['required' , 'string' , 'max:255'],
            'sku' => ['required' , 'string' , 'max:100', Rule::unique('products', 'sku')->ignore($this->route('product'))],
            'description' => ['nullable' , 'string'],
            'price' => ['required' , 'numeric' , 'min:0'],
            'status' => ['required' , 'in:active,inactive']
        ];
    }
}
