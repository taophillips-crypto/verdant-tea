import Link from "next/link";

const LINKS = {
  Teas: [
    { href: "/collections/green", label: "Green Teas" },
    { href: "/collections/oolong", label: "Oolong" },
    { href: "/collections/black", label: "Black Teas" },
    { href: "/collections/herbal", label: "Herbal & Blends" },
    { href: "/products?filter=featured", label: "New Arrivals" },
  ],
  Teaware: [
    { href: "/collections/accessories", label: "All Teaware" },
    { href: "/collections/accessories", label: "Kyusu & Teapots" },
    { href: "/collections/accessories", label: "Gaiwans" },
    { href: "/collections/accessories", label: "Cups & Bowls" },
    { href: "/collections/gifts", label: "Gift Sets" },
  ],
  Learn: [
    { href: "/brewing", label: "Brewing Guides" },
    { href: "/about", label: "Our Story" },
    { href: "/sourcing", label: "Sourcing" },
    { href: "/faq", label: "FAQ" },
    { href: "/blog", label: "Journal" },
  ],
  Help: [
    { href: "/shipping", label: "Shipping & Returns" },
    { href: "/contact", label: "Contact Us" },
    { href: "/wholesale", label: "Wholesale" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-0">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <p className="font-serif text-2xl text-white mb-2">Verdant Tea</p>
              <p className="text-sm text-white/50 leading-relaxed">
                Single-origin teas and teaware, sourced directly from family
                farms across Japan, Taiwan, and China.
              </p>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-white/40 mb-3">
                Join the Newsletter
              </p>
              <p className="text-xs text-white/40 mb-3 leading-relaxed">
                Seasonal arrivals, brewing notes, and quiet contemplations.
              </p>
              <form className="flex">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 text-sm px-3 py-2 bg-white/5 border border-white/10 text-white placeholder:text-white/30 rounded-l focus:outline-none focus:border-white/30 transition-colors"
                />
                <button
                  type="submit"
                  className="text-xs font-medium px-4 py-2 bg-primary text-white rounded-r hover:bg-primary/90 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/40 mb-4">
                {heading}
              </p>
              <ul className="space-y-2.5">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Verdant Tea. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white/20 text-xs">
            <span>Made with care.</span>
            <span>·</span>
            <span>Free shipping over $50.</span>
            <span>·</span>
            <Link href="/faq" className="hover:text-white/50 transition-colors">
              Questions?
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
