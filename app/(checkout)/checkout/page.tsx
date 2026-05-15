"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { PRODUCTS } from "@/lib/supabase/products";
import Button from "@/components/ui/Button";

interface CartEntry {
  key: string;
  productId: string;
  weightOption: { grams: number; priceInCents: number };
  quantity: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setEntries(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  const subtotal = entries.reduce(
    (sum, e) => sum + e.weightOption.priceInCents * e.quantity,
    0
  );
  const shipping = subtotal >= 5000 ? 0 : 595;
  const total = subtotal + shipping;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: entries }),
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-3xl text-ink mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
          <section>
            <h2 className="font-serif text-lg text-ink mb-4">Contact</h2>
            <input
              type="email"
              placeholder="Email address"
              required
              className="w-full text-sm px-4 py-2.5 border border-border rounded focus:outline-none focus:border-primary transition-colors"
            />
          </section>

          <section>
            <h2 className="font-serif text-lg text-ink mb-4">Shipping address</h2>
            <div className="space-y-3">
              <input
                placeholder="Full name"
                required
                className="w-full text-sm px-4 py-2.5 border border-border rounded focus:outline-none focus:border-primary transition-colors"
              />
              <input
                placeholder="Address line 1"
                required
                className="w-full text-sm px-4 py-2.5 border border-border rounded focus:outline-none focus:border-primary transition-colors"
              />
              <input
                placeholder="Address line 2 (optional)"
                className="w-full text-sm px-4 py-2.5 border border-border rounded focus:outline-none focus:border-primary transition-colors"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="City"
                  required
                  className="w-full text-sm px-4 py-2.5 border border-border rounded focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  placeholder="ZIP / Postcode"
                  required
                  className="w-full text-sm px-4 py-2.5 border border-border rounded focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <select
                required
                defaultValue=""
                className="w-full text-sm px-4 py-2.5 border border-border rounded focus:outline-none focus:border-primary transition-colors text-muted"
              >
                <option value="" disabled>Country</option>
                <option value="US">United States</option>
                <option value="GB">United Kingdom</option>
                <option value="CA">Canada</option>
                <option value="AU">Australia</option>
              </select>
            </div>
          </section>

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Redirecting to payment…" : `Pay ${formatPrice(total)}`}
          </Button>
          <p className="text-xs text-muted text-center">
            You will be redirected to Stripe to complete your payment securely.
          </p>
        </form>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="bg-primary/5 border border-border rounded-sm p-6">
            <h2 className="font-serif text-lg text-ink mb-4">Your order</h2>
            <div className="space-y-3 mb-4">
              {entries.map((entry) => {
                const product = PRODUCTS.find((p) => p.id === entry.productId);
                if (!product) return null;
                return (
                  <div key={entry.key} className="flex justify-between text-sm">
                    <span className="text-ink">
                      {product.name}
                      <span className="text-muted ml-1">×{entry.quantity}</span>
                    </span>
                    <span className="text-ink">
                      {formatPrice(entry.weightOption.priceInCents * entry.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-border pt-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between font-medium text-ink pt-2 border-t border-border">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
