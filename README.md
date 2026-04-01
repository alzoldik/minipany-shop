# MiniPany

A polished Next.js + Tailwind bakery and catering website with an owner-facing admin dashboard.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase-ready data/auth structure
- Reusable component system
- Mobile-first, premium bakery visual system

## Key features

- Customer-facing pages: Home, Menu, Product details, About, Catering, Contact
- Responsive product grid with search, filters, sorting, and availability states
- Product details page with WhatsApp ordering and Instagram links
- Admin dashboard with login, product/category/inquiry management skeleton
- Content and inquiry APIs with validation
- Soft pastel bakery design and premium UI patterns

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Run the project:

```bash
npm run dev
```

## Notes

- The admin dashboard is built with Supabase auth scaffolding and local mock data fallback for starter use.
- `src/lib/data.ts` contains example products, categories, site text, reviews and inquiries.
- Replace Supabase keys in `.env.local` to connect to a real backend.
- The WhatsApp order flow uses prefilled messages and clear customer order prompts.
