import Link from "next/link";

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link href="/" className="font-serif text-lg text-ink">
            Verdant Tea
          </Link>
          <span className="text-sm text-muted">Secure Checkout</span>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
