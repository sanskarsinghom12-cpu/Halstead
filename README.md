# HALSTEAD — Premium Clothing Brand Demo

A full production-grade e-commerce front end built to demonstrate premium Shopify/DTC-tier design and
engineering. **This is a portfolio demo** — there is no real payment processing or backend; cart,
wishlist, and checkout are fully functional client-side experiences backed by local storage.

## Brand

- **Name:** HALSTEAD
- **Tagline:** "Built to Last. Worn to Prove It."
- **Positioning:** Heavyweight American essentials — hoodies, selvedge denim, cargos, field jackets —
  inspired by Fear of God, Aime Leon Dore, Nike, and Apple's product-page restraint.
- **Logo concept:** Wordmark-only, set in Fraunces (serif) at wide tracking, paired with a monogram "H"
  used as the favicon/app icon.
- **Palette:** Ink Black `#0B0B0C`, Bone Paper `#F3F0E9`, Stone `#B7AFA0`, Moss `#3F4A38`, Rust `#7B3324`.
- **Typography:** Fraunces (display/editorial), Inter (UI/body), IBM Plex Mono (labels, prices, SKUs —
  an intentional nod to Apple's spec-sheet typography).
- **Voice:** Confident, understated, materials-first. Short sentences. No hype language, no exclamation
  points — the copy reads like a product engineer wrote it, not a marketer.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (fully custom design tokens — no default gray/blue palette)
- Framer Motion (page/scroll/gesture animation)
- Zustand (cart, wishlist, recently-viewed, persisted to localStorage)
- Lucide React (icons)

## Pages

Home · Shop (filter + sort) · Product Detail · About · Contact · Cart · Wishlist · FAQ · Size Guide ·
Order Tracking — plus generated `sitemap.xml`, `robots.txt`, and a dynamic OG icon.

## Features implemented

Dark mode (flash-free), sticky navbar that compresses on scroll, full-screen search overlay, wishlist,
client-side filtering/sorting, quick view modal, sticky add-to-cart bar, skeleton loaders, scroll-reveal
animations, cursor-follow image zoom, product gallery, star ratings + review breakdown, recently viewed,
recommended products, JSON-LD structured data (Product + FAQPage) for rich search results.

## Local setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

> **Note on this build:** this project was authored in a sandboxed environment without npm registry
> access, so `npm install` / `npm run build` could not be executed here to produce a build log. Every
> file was hand-reviewed for import correctness and brace/paren balance, but run `npm run build` locally
> before presenting to a client to catch anything environment-specific. If the Unsplash photo IDs used
> as placeholder imagery return a 404 for any product, swap in a new URL from unsplash.com — the `<Image>`
> components are already configured for `images.unsplash.com` in `next.config.mjs`.

## Deploying to Vercel (free)

1. Push this project to a GitHub repository (create a new repo, then:
   ```bash
   git init
   git add .
   git commit -m "Initial commit — HALSTEAD"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub (free tier is sufficient).
3. Click **Add New → Project**, select your repository, and click **Import**.
4. Vercel auto-detects Next.js — leave all build settings on their defaults (`next build` / `.next`).
5. Click **Deploy**. Your live URL (e.g. `halstead.vercel.app`) is ready in under two minutes.
6. Optional: in **Project Settings → Domains**, attach a custom domain if you have one.

Every subsequent `git push` to `main` triggers an automatic redeploy — no extra configuration needed.

## Performance & accessibility notes

- All images use `next/image` with responsive `sizes` for correct srcset generation.
- Fonts are loaded via `next/font/google` (self-hosted, zero layout shift, no external font requests).
- Animations respect `prefers-reduced-motion`.
- All interactive controls have visible focus states, `aria-label`s, and `aria-pressed`/`aria-expanded`
  where relevant.
- Cart, wishlist, and search are keyboard-operable and screen-reader labeled.
