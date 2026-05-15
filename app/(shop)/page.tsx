import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/shop/ProductCard";
import { getFeaturedProducts, getProductsByCategory, getProductBySlug } from "@/lib/supabase/products";
import { COLLECTIONS } from "@/lib/utils";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const newArrivals = featured.slice(0, 3);
  const greenTeas = getProductsByCategory("green");
  const oolongTeas = getProductsByCategory("oolong");

  return (
    <div className="overflow-x-hidden">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative h-[92vh] min-h-[600px] flex items-end bg-ink">
        {/* Background — atmospheric gradient placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-ink/70 to-ink overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,_rgba(44,95,46,0.4)_0%,_transparent_70%)]" />
          {/* Texture overlay */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "200px" }} />
        </div>

        {/* Floating badge */}
        <div className="absolute top-12 right-8 lg:right-16 hidden md:block">
          <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center rotate-12">
            <p className="text-[9px] font-medium tracking-[0.2em] uppercase text-white/60 text-center leading-tight">
              Spring<br/>Harvest<br/>2025
            </p>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20 w-full">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.3em] uppercase text-white/50 mb-5">
              Single-Origin · Hand-Sourced · Seasonal
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[5rem] text-white leading-[1.05] mb-7">
              Tea worth<br />
              <span className="italic text-primary/90">savouring slowly</span>
            </h1>
            <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-10 max-w-lg">
              Rare teas sourced directly from family farms across Japan, Taiwan, and China.
              Each leaf carries the story of its terroir.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-ink text-sm font-medium rounded hover:bg-white/90 transition-all duration-200 group"
              >
                Explore Teas
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
                  <path d="M3 8h10M9 4l4 4-4 4"/>
                </svg>
              </Link>
              <Link
                href="/collections/gifts"
                className="inline-flex px-7 py-3.5 border border-white/25 text-white text-sm font-medium rounded hover:border-white/50 transition-colors duration-200"
              >
                Gift Sets
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-white/30" />
          <p className="text-[9px] tracking-[0.2em] uppercase">Scroll</p>
        </div>
      </section>

      {/* ── Ticker bar ───────────────────────────────────────────────── */}
      <div className="bg-primary text-white text-xs font-medium tracking-[0.15em] uppercase overflow-hidden py-2.5">
        <div className="flex gap-10 animate-none whitespace-nowrap px-6">
          {["Free shipping over $50", "New arrivals: Gyokuro & Alishan Oolong", "Spring harvest now in stock", "Free shipping over $50", "New arrivals: Gyokuro & Alishan Oolong", "Spring harvest now in stock"].map((t, i) => (
            <span key={i} className="shrink-0">
              {t}
              <span className="mx-5 opacity-40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── New Arrivals ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">
              Spring 2025
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-ink">New Arrivals</h2>
          </div>
          <Link href="/products?filter=featured" className="hidden sm:flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors group">
            View all
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M3 8h10M9 4l4 4-4 4"/>
            </svg>
          </Link>
        </div>

        {/* Asymmetric 3-up: 1 large left + 2 stacked right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {newArrivals[0] && (
            <div className="lg:col-span-3">
              <ProductCard product={newArrivals[0]} size="large" />
            </div>
          )}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {newArrivals.slice(1, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Origin Story editorial band ───────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[540px]">
        {/* Text side */}
        <div className="flex items-center bg-ink px-8 sm:px-12 lg:px-16 py-16 lg:py-20">
          <div className="max-w-md">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent mb-5">
              From the Source
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-white leading-tight mb-6">
              We visit every<br />
              <em className="not-italic text-primary/90">farm we buy from</em>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-5">
              Direct trade isn't a marketing term for us — it's a practice. Each season
              our team travels to Japan, Taiwan, and China to taste, negotiate, and build
              relationships with the farmers behind every cup.
            </p>
            <p className="text-white/60 text-base leading-relaxed mb-8">
              No middlemen. No compromises. Just exceptional tea at fair prices.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-white border-b border-white/30 hover:border-white pb-0.5 transition-colors group"
            >
              Our sourcing story
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
                <path d="M3 8h10M9 4l4 4-4 4"/>
              </svg>
            </Link>
          </div>
        </div>

        {/* Image side — tea plantation */}
        <div className="relative min-h-[360px] lg:min-h-0 overflow-hidden">
          <Image
            src="https://images.pexels.com/photos/6225637/pexels-photo-6225637.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt="Tea plantation farm"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent" />
          {/* Origin chips */}
          <div className="absolute bottom-8 left-8 space-y-3">
            {[
              { label: "Uji, Kyoto", type: "Green Tea" },
              { label: "Alishan, Taiwan", type: "High-Mountain Oolong" },
              { label: "Chaozhou, Guangdong", type: "Dan Cong Oolong" },
              { label: "Darjeeling, India", type: "First Flush Black" },
            ].map(({ label, type }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-2 bg-ink/60 border border-white/10 rounded-sm backdrop-blur-sm w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium text-white">{label}</p>
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">{type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Collections horizontal scroll ─────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">Browse</p>
              <h2 className="font-serif text-4xl lg:text-5xl text-ink">Collections</h2>
            </div>
          </div>
        </div>

        {/* Horizontal scroll container */}
        <div className="pl-4 sm:pl-6 lg:pl-8 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory" style={{ scrollbarWidth: "none" }}>
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="group relative flex-shrink-0 w-[260px] sm:w-[300px] aspect-[3/4] rounded-sm overflow-hidden snap-start bg-border/20"
            >
              {col.image && (
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="300px"
                />
              )}
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-serif text-white text-xl mb-1 leading-tight">{col.name}</p>
                <p className="text-white/55 text-xs leading-relaxed line-clamp-2">{col.description}</p>
                <p className="mt-3 text-xs text-white/40 group-hover:text-white/90 transition-colors flex items-center gap-1">
                  Explore
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
                    <path d="M3 8h10M9 4l4 4-4 4"/>
                  </svg>
                </p>
              </div>
            </Link>
          ))}
          <div className="flex-shrink-0 w-4" aria-hidden />
        </div>
      </section>

      {/* ── Green Tea spotlight ───────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 border-t border-border">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">From Japan</p>
            <h2 className="font-serif text-3xl text-ink">Green Teas</h2>
          </div>
          <Link href="/collections/green" className="hidden sm:flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors group">
            See all green teas
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M3 8h10M9 4l4 4-4 4"/>
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {greenTeas.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ── Trust pillars ─────────────────────────────────────────────── */}
      <section className="bg-primary/[0.04] border-y border-border py-16 lg:py-20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2C5F2E" strokeWidth="1.25" strokeLinecap="round">
                    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 3.9 2.4-7.4L2 9.4h7.6z"/>
                  </svg>
                ),
                title: "Direct Trade",
                body: "We travel to source farms annually and pay above-market rates for exceptional quality.",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2C5F2E" strokeWidth="1.25" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 8v4l3 3"/>
                  </svg>
                ),
                title: "Small-Batch Fresh",
                body: "Orders are placed seasonally so stock turns over quickly. Freshness guaranteed.",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2C5F2E" strokeWidth="1.25" strokeLinecap="round">
                    <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM12 12h.01"/>
                    <path d="M17 12h.01M7 12h.01"/>
                  </svg>
                ),
                title: "Free Shipping $50+",
                body: "Free domestic shipping on all orders over $50. International available.",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2C5F2E" strokeWidth="1.25" strokeLinecap="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                ),
                title: "Happiness Guarantee",
                body: "Not in love with your tea? We'll replace it or refund — no questions asked.",
              },
            ].map(({ icon, title, body }) => (
              <div key={title} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                  {icon}
                </div>
                <div>
                  <p className="font-serif text-base text-ink mb-1">{title}</p>
                  <p className="text-sm text-muted leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Oolong spotlight ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 border-b border-border">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">Taiwan & China</p>
            <h2 className="font-serif text-3xl text-ink">Oolongs</h2>
          </div>
          <Link href="/collections/oolong" className="hidden sm:flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors group">
            All oolongs
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M3 8h10M9 4l4 4-4 4"/>
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {oolongTeas.map((p) => (
            <ProductCard key={p.id} product={p} size="large" />
          ))}
        </div>
      </section>

      {/* ── Gift CTA ──────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-sm overflow-hidden">
          {/* Text */}
          <div className="bg-accent px-10 lg:px-14 py-14 lg:py-16 flex items-center">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/60 mb-4">
                For Someone Special
              </p>
              <h2 className="font-serif text-4xl text-white leading-tight mb-5">
                Give the gift<br />of stillness
              </h2>
              <p className="text-white/70 text-base leading-relaxed mb-8 max-w-sm">
                Our Discovery Gift Set includes four signature teas — presented in a hand-finished
                hinoki cedar box. The perfect introduction to the world of fine tea.
              </p>
              <Link
                href="/collections/gifts"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-accent text-sm font-medium rounded hover:bg-white/90 transition-colors group"
              >
                Shop Gift Sets
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="group-hover:translate-x-0.5 transition-transform">
                  <path d="M3 8h10M9 4l4 4-4 4"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="relative bg-gradient-to-br from-accent/20 to-background min-h-[280px] lg:min-h-0 flex items-center justify-center border border-accent/20 border-l-0">
            <div className="text-center space-y-2">
              <span className="text-7xl opacity-30">🎁</span>
              <p className="text-muted text-sm mt-4">Discovery Gift Set</p>
              <p className="font-serif text-ink text-2xl">$88.00</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Brewing education strip ───────────────────────────────────── */}
      <section className="border-t border-border py-16 bg-primary/[0.03]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">Learn</p>
            <h2 className="font-serif text-3xl text-ink">The Ritual of Brewing</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Water Temperature", body: "Green teas: 60–70°C. Oolongs: 80–90°C. Black teas: 90–95°C. Never boiling for delicate leaves.", icon: "♨️" },
              { step: "02", title: "Leaf Ratio", body: "Start with 3g per 200ml for western-style. For gongfu, use 7–10g per 150ml for multiple short steepings.", icon: "⚖️" },
              { step: "03", title: "Multiple Steepings", body: "Quality loose-leaf opens over 3–5 steepings. Add 20–30 seconds to each subsequent steep.", icon: "🔄" },
            ].map(({ step, title, body, icon }) => (
              <div key={step} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-xs font-serif text-primary">
                  {step}
                </div>
                <div>
                  <p className="font-serif text-base text-ink mb-2">{title}</p>
                  <p className="text-sm text-muted leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/brewing" className="text-sm text-primary hover:underline underline-offset-4">
              Full brewing guides →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
