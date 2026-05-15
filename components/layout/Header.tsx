"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

const NAV = [
  {
    label: "Teas",
    href: "/products",
    groups: [
      {
        heading: "By Type",
        links: [
          { href: "/collections/green", label: "Green Teas" },
          { href: "/collections/oolong", label: "Oolong" },
          { href: "/collections/black", label: "Black Teas" },
          { href: "/collections/herbal", label: "Herbal & Blends" },
        ],
      },
      {
        heading: "By Origin",
        links: [
          { href: "/products?origin=japan", label: "Japan" },
          { href: "/products?origin=taiwan", label: "Taiwan" },
          { href: "/products?origin=china", label: "China" },
          { href: "/products?origin=india", label: "India" },
        ],
      },
      {
        heading: "Discover",
        links: [
          { href: "/products?filter=featured", label: "New Arrivals" },
          { href: "/products?filter=featured", label: "Staff Picks" },
          { href: "/products?filter=featured", label: "Seasonal" },
        ],
      },
    ],
  },
  {
    label: "Teaware",
    href: "/collections/accessories",
    groups: [
      {
        heading: "By Style",
        links: [
          { href: "/collections/accessories", label: "Japanese" },
          { href: "/collections/accessories", label: "Chinese Gongfu" },
          { href: "/collections/accessories", label: "Western" },
        ],
      },
      {
        heading: "By Item",
        links: [
          { href: "/collections/accessories", label: "Kyusu & Teapots" },
          { href: "/collections/accessories", label: "Gaiwans" },
          { href: "/collections/accessories", label: "Cups & Bowls" },
          { href: "/collections/accessories", label: "Kettles" },
        ],
      },
    ],
  },
  { label: "Gifts", href: "/collections/gifts" },
  { label: "Our Story", href: "/about" },
];

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  function enter(label: string) {
    if (timeout.current) clearTimeout(timeout.current);
    setOpen(label);
  }
  function leave() {
    timeout.current = setTimeout(() => setOpen(null), 120);
  }

  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-primary">
              <path d="M12 3C8.5 3 6 7 6 11c0 3 1.5 5.5 3.5 6.5C11 19 12 19 12 19s1-.5 2.5-1.5C16.5 16.5 18 14 18 11c0-4-2.5-8-6-8z" fill="currentColor" opacity=".15"/>
              <path d="M12 3C8.5 3 6 7 6 11c0 3 1.5 5.5 3.5 6.5C11 19 12 19 12 19s1-.5 2.5-1.5C16.5 16.5 18 14 18 11c0-4-2.5-8-6-8z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round"/>
              <path d="M12 19v2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
              <path d="M9 21h6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
            </svg>
            <span className="font-serif text-[1.2rem] text-ink tracking-tight group-hover:text-primary transition-colors duration-200">
              Verdant Tea
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((item) =>
              item.groups ? (
                <div
                  key={item.label}
                  onMouseEnter={() => enter(item.label)}
                  onMouseLeave={leave}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "text-sm transition-colors duration-150 py-5 flex items-center gap-1",
                      open === item.label ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {item.label}
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" className={cn("transition-transform duration-150 mt-px", open === item.label ? "rotate-180" : "")}>
                      <path d="M2 4l4 4 4-4"/>
                    </svg>
                  </Link>

                  {/* Mega-menu */}
                  <div
                    className={cn(
                      "absolute top-full left-1/2 -translate-x-1/2 mt-0 bg-background border border-border shadow-lg rounded-sm transition-all duration-150 origin-top",
                      open === item.label ? "opacity-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-95 pointer-events-none"
                    )}
                    onMouseEnter={() => enter(item.label)}
                    onMouseLeave={leave}
                  >
                    <div className="flex gap-0 p-6 min-w-[460px]">
                      {item.groups.map((group) => (
                        <div key={group.heading} className="pr-8 last:pr-0 min-w-[130px]">
                          <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-muted mb-3">
                            {group.heading}
                          </p>
                          <ul className="space-y-2">
                            {group.links.map((link) => (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  onClick={() => setOpen(null)}
                                  className="text-sm text-ink hover:text-primary transition-colors"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-muted hover:text-ink transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <button className="hidden lg:block text-muted hover:text-ink transition-colors" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="7"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
            </button>

            <Link href="/cart" className="relative text-ink hover:text-primary transition-colors" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </Link>

            {/* Mobile burger */}
            <button
              className="lg:hidden text-ink"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                {mobileOpen ? (
                  <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                ) : (
                  <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={cn(
        "lg:hidden border-t border-border bg-background overflow-hidden transition-all duration-300",
        mobileOpen ? "max-h-[80vh] overflow-y-auto" : "max-h-0"
      )}>
        <nav className="px-4 py-5 space-y-1">
          {NAV.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-sm font-medium text-ink border-b border-border/50"
              >
                {item.label}
              </Link>
              {item.groups && (
                <div className="pl-3 py-2 space-y-1">
                  {item.groups.flatMap((g) => g.links).map((link) => (
                    <Link
                      key={link.label + link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-sm text-muted hover:text-ink transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
