"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { formatPrice, formatWeight } from "@/lib/utils";
import type { Product, WeightOption } from "@/types";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const [selectedOption, setSelectedOption] = useState<WeightOption>(
    product.weightOptions[0]
  );
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const key = `${product.id}-${selectedOption.grams}`;
    const existing = cart.find((i: { key: string }) => i.key === key);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ key, productId: product.id, weightOption: selectedOption, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="space-y-4">
      {/* Weight selector */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-muted mb-2">
          Size
        </p>
        <div className="flex flex-wrap gap-2">
          {product.weightOptions.map((opt) => (
            <button
              key={opt.grams}
              onClick={() => setSelectedOption(opt)}
              className={`px-4 py-2 text-sm rounded border transition-all ${
                selectedOption.grams === opt.grams
                  ? "border-primary bg-primary text-white"
                  : "border-border text-ink hover:border-primary"
              }`}
            >
              {formatWeight(opt.grams)} — {formatPrice(opt.priceInCents)}
            </button>
          ))}
        </div>
      </div>

      <Button
        onClick={handleAddToCart}
        disabled={!product.inStock}
        size="lg"
        className="w-full"
      >
        {!product.inStock
          ? "Out of Stock"
          : added
          ? "Added to Cart ✓"
          : "Add to Cart"}
      </Button>
    </div>
  );
}
