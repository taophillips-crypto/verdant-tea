import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { PRODUCTS } from "@/lib/supabase/products";

export async function POST(req: NextRequest) {
  const { items } = await req.json();

  const lineItems = items.map((entry: {
    productId: string;
    weightOption: { grams: number; priceInCents: number };
    quantity: number;
  }) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    if (!product) throw new Error(`Product not found: ${entry.productId}`);
    return {
      price_data: {
        currency: "usd",
        product_data: {
          name: `${product.name} (${entry.weightOption.grams}g)`,
          description: product.description,
        },
        unit_amount: entry.weightOption.priceInCents,
      },
      quantity: entry.quantity,
    };
  });

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
    shipping_address_collection: {
      allowed_countries: ["US", "GB", "CA", "AU"],
    },
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: { amount: 595, currency: "usd" },
          display_name: "Standard Shipping",
          delivery_estimate: {
            minimum: { unit: "business_day", value: 3 },
            maximum: { unit: "business_day", value: 7 },
          },
        },
      },
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: { amount: 0, currency: "usd" },
          display_name: "Free Shipping (orders $50+)",
          delivery_estimate: {
            minimum: { unit: "business_day", value: 5 },
            maximum: { unit: "business_day", value: 10 },
          },
        },
      },
    ],
  });

  return NextResponse.json({ url: session.url });
}
