import Link from "next/link";

export default function OrderConfirmationPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#2C5F2E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <h1 className="font-serif text-4xl text-ink mb-4">Order confirmed</h1>
      <p className="text-muted leading-relaxed mb-8">
        Thank you for your order. You will receive a confirmation email shortly.
        Your tea will be carefully packed and dispatched within 1–2 business days.
      </p>
      <Link
        href="/products"
        className="inline-flex px-7 py-3 bg-primary text-white text-sm font-medium rounded hover:bg-primary/90 transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
