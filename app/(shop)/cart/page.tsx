"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice, formatWeight } from "@/lib/utils";
import { PRODUCTS } from "@/lib/supabase/products";
import Button from "@/components/ui/Button";

interface CartEntry {
  key: string;
  productId: string;
  weightOption: { grams: number; priceInCents: number };
  quantity: number;
}

export default function CartPage() {
  const [entries, setEntries] = useState<CartEntry[]>([]);

  useEffect(() => {
    setEntries(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  function remove(key: string) {
    const next = entries.filter((e) => e.key !== key);
    setEntries(next);
    localStorage.setItem("cart", JSON.stringify(next));
  }

  function adjust(key: string, delta: number) {
    const next = entries
      .map((e) => (e.key === key ? { ...e, quantity: e.quantity + delta } : e))
      .filter((e) => e.quantity > 0);
    setEntries(next);
    localStorage.setItem("cart", JSON.stringify(next));
  }

  const total = entries.reduce(
    (sum, e) => sum + e.weightOption.priceInCents * e.quantity,
    0
  );

  if (entries.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="font-serif text-3xl text-ink mb-4">Your cart is empty</p>
        <p className="text-muted mb-8">Find your next favourite tea below.</p>
        <Link
          href="/products"
          className="inline-flex px-7 py-3 bg-primary text-white text-sm font-medium rounded hover:bg-primary/90 transition-colors"
        >
          Browse Teas
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl text-ink mb-10">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {entries.map((entry) => {
            const product = PRODUCTS.find((p) => p.id === entry.productId);
            if (!product) return null;
            return (
              <div
                key={entry.key}
                className="flex gap-4 p-4 border border-border rounded-sm"
              >
                <div className="w-20 h-20 flex-shrink-0 rounded bg-border/30 flex items-center justify-center text-2xl">
                  {product.category === "accessories" ? "🫖" : "🍵"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-ink">{product.name}</p>
                  <p className="text-xs text-muted mt-0.5">
                    {formatWeight(entry.weightOption.grams)}
                  </p>
                  <p className="text-sm font-medium text-ink mt-2">
                    {formatPrice(entry.weightOption.priceInCents)}
                  </p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => remove(entry.key)}
                    className="text-muted hover:text-ink text-xs transition-colors"
                  >
                    Remove
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => adjust(entry.key, -1)}
                      className="w-7 h-7 border border-border rounded text-ink hover:border-primary transition-colors"
                    >
                      −
                    </button>
                    <span className="text-sm w-4 text-center">{entry.quantity}</span>
                    <button
                      onClick={() => adjust(entry.key, 1)}
                      className="w-7 h-7 border border-border rounded text-ink hover:border-primary transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="bg-primary/5 border border-border rounded-sm p-6 h-fit">
          <h2 className="font-serif text-lg text-ink mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span>{total >= 5000 ? "Free" : formatPrice(595)}</span>
            </div>
          </div>
          <div className="border-t border-border pt-4 flex justify-between font-medium text-ink mb-6">
            <span>Total</span>
            <span>{formatPrice(total >= 5000 ? total : total + 595)}</span>
          </div>
          <Link href="/checkout">
            <Button size="lg" className="w-full">
              Checkout
            </Button>
          </Link>
          <p className="text-xs text-muted text-center mt-3">
            Free shipping on orders over {formatPrice(5000)}
          </p>
        </div>
      </div>
    </div>
  );
}
