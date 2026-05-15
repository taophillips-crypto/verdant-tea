# Tea Shop — Ecommerce Website

A premium tea ecommerce website inspired by the aesthetic of Chado Tea House (chadoteahouse.com). Clean, minimalist, and focused on quality products.

> **Note:** Update the shop name throughout once decided.

## Tech Stack

| Layer | Tool | Notes |
|---|---|---|
| Framework | Next.js 14+ (App Router) | React-based, SSR/SSG support |
| Styling | Tailwind CSS | Utility-first, matches palette easily |
| Payments | Stripe | Checkout, webhooks, refunds |
| Database | Supabase | Postgres + auth + storage |
| Deployment | Vercel | Optimized for Next.js |
| Language | TypeScript | Always use TypeScript |

## Color Palette

```
Background:  #FAF8F3  (warm off-white)
Primary:     #2C5F2E  (forest green)
Accent:      #8B6914  (warm gold/amber)
Text:        #1A1A1A  (near black)
Muted:       #6B6B6B  (gray)
Border:      #E8E2D9  (warm light gray)
```

These are defined as CSS custom properties in `app/globals.css` and as Tailwind theme extensions in `tailwind.config.ts`.

## Project Structure

```
tea-shop/
├── app/                    # Next.js App Router pages
│   ├── (shop)/             # Main storefront routes
│   │   ├── page.tsx        # Homepage
│   │   ├── products/       # Product catalog & detail pages
│   │   ├── collections/    # Tea category pages
│   │   └── cart/           # Cart page
│   ├── (checkout)/         # Checkout flow
│   ├── api/                # API routes (Stripe webhooks, etc.)
│   └── layout.tsx          # Root layout
├── components/
│   ├── ui/                 # Reusable primitives (Button, Card, etc.)
│   ├── shop/               # Shop-specific components (ProductCard, Cart, etc.)
│   └── layout/             # Header, Footer, Nav
├── lib/
│   ├── supabase/           # Supabase client and queries
│   ├── stripe/             # Stripe helpers
│   └── utils.ts            # Shared utilities
├── types/                  # TypeScript type definitions
└── public/                 # Static assets (images, fonts)
```

## Key Commands

```bash
npm run dev       # Start dev server at localhost:3000
npm run build     # Production build
npm run lint      # ESLint
npm run typecheck # tsc --noEmit
```

## Product Catalog

Core product categories (similar to Chado):
- Green teas (Gyokuro, Sencha, Matcha)
- Oolong teas
- Black teas
- Herbal & blends
- Tea accessories
- Gift sets

Each product has: name, description, price, images, category, stock status, weight options.

## Coding Conventions

- Always use TypeScript — no `any` types
- Use Next.js App Router (not Pages Router)
- Server Components by default; add `"use client"` only when needed
- Tailwind for all styling — no separate CSS files except `globals.css`
- Supabase for all database reads/writes
- Keep components small and focused
- All prices stored in cents (integers) in the database; format for display with a utility function

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

Store in `.env.local` (never commit this file).

## Features to Build

- [ ] Homepage with hero, featured products, collections grid
- [ ] Product catalog with filtering by category
- [ ] Product detail page with image gallery, description, add to cart
- [ ] Shopping cart (drawer or page)
- [ ] Stripe checkout
- [ ] Order confirmation page
- [ ] Basic auth (Supabase) for account/order history
- [ ] Admin: simple product management via Supabase dashboard
