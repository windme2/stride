# Stride

### A sneaker store you can shop end to end, from the first scroll to the courier knocking.

Stride is a demo storefront for a sneaker shop in Bangkok. It is built to feel like the real thing: 60 styles across seven categories, a bag that remembers you, a checkout that takes a sign-in or a guest, and an order you can watch move from "placed" to "delivered". Prices switch between US dollars and Thai baht with a little odometer roll. Nothing leaves the browser; the bag, wishlist, orders, reviews and account all live in `localStorage`, and no payment is ever taken.

![Hero](docs/hero.jpg)

| Quick view | Compare | Order tracking |
| --- | --- | --- |
| ![Quick view modal with sizes and add to bag](docs/quick-view.jpg) | ![Three high-tops compared side by side](docs/compare.jpg) | ![Order timeline at the Shipped step](docs/tracking.jpg) |

## Features

**Browse and compare**

- Browse featured pairs in a responsive carousel. Search suggestions show a product photo, brand and price as you type.
- The shop filters by category, collection, brand, price band and size, sorts five ways, and keeps everything in the URL so a filtered view can be shared. It loads twelve styles at a time.
- Add a pair from the product card or open **Quick view** to choose colour, size and quantity.
- **Compare** up to three styles side by side by price, rating, colours and sizes in stock. The comparison marks the best price and top-rated pair.
- Filter product reviews by star rating or write your own. Sold-out sizes offer a simulated back-in-stock signup, and on phones the buy button stays within reach as you scroll.

**Checkout and tracking**

- The bag drawer shows how far you are from free shipping and suggests three pairs to **complete the look**. Promo codes `WELCOME10` and `FREESHIP` work.
- Check out as a guest or sign in with **Use demo account**. Blank checkout fields are filled with sample details.
- **Order tracking** at `/track` shows five steps, a simulated courier number and an estimate. The order reaches Delivered after about three minutes.

**Personalisation and help**

- Switch between USD and THB. Product prices, the free-shipping amount and bag totals roll to the new amounts.
- Save pairs to a wishlist, revisit recently viewed styles and see previous orders on the account page. Use **Reset demo data** in the footer to start fresh.
- Limited drops count down to Friday at 10:00 Bangkok time and offer a simulated reminder. Browse the journal, FAQs, size guide and demo contact form.

![Catalog](docs/catalog.jpg)

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) and React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion |
| Testing | Vitest |
| Typography | Anton for headings, Manrope for body text |

Photos come from Unsplash. The brands (Heritage, Courtside, Northway, Stride Lab) and every product name are fictional. Some photos show real shoes and logos.

## Getting started

This project requires Node.js 22.12 or later and pnpm. To install the pinned pnpm version, run `npm install --global pnpm@10.28.0`.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Build for production |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Lint with ESLint |
| `pnpm test` | Test money, pricing, reviews and order tracking |

### Configuration

`SITE_URL` is the optional public address used for link previews and product structured data. It defaults to the Vercel production URL when available and otherwise to `http://localhost:3000`.

## Notes

Most pages are pre-rendered, including the shop grid, product pages, journal posts and help pages. Dynamic slug routes read `params` inside a `<Suspense>` boundary with a skeleton fallback so Partial Prefetching can show the App Shell before the full page loads. `/help` redirects to the FAQ from `next.config.ts`.

Prices are stored once, in baht. US dollars are a regional price list derived at a fixed rate and rounded to whole dollars (`src/lib/money.ts`), and shipping thresholds are set per currency (`src/lib/pricing.ts`). An order keeps the currency it was placed in, so switching to USD later doesn't rewrite a baht receipt.

The rolling price (`src/components/ui/rolling-price.tsx`) is plain CSS. Each digit is a 0–9 column in a one-line window, moved with `translateY`. On a currency switch the columns get a new key, remount and play a `price-roll` keyframe from zero, staggered from the right. The keyframe only has a `from` and uses `animation-fill-mode: backwards`, so once it finishes the column falls back to its transition and later changes in the same currency (a bag total going up) roll smoothly instead of snapping. An earlier version animated each digit with Motion; with a few hundred digits on the page, a switch stalled the main thread for a moment, so it moved to CSS.

The announcement strip is a CSS marquee (two copies, `translateX(0 → -50%)`), which runs on the compositor and keeps going while React re-renders. A percentage-based loop jumps if its width changes, so the free-shipping amount sits in a slot as wide as the longest amount in any currency: an `inline-grid` stacks every currency's figure invisibly in one cell with the visible price on top.

The bag, wishlist, orders, reviews, compare list and account live in a small external store (`src/lib/store.ts`) read through `useSyncExternalStore`. The server snapshot is always empty, so the pre-rendered HTML and the first client render match and the saved state appears right after hydration. Components only call the hooks and `actions`, so wiring a real backend means replacing those action bodies.

The desktop search box lives in a `flex-1` slot between the menu and the currency toggle. Opening it springs the pill's width to 100% of that slot (capped at 420px), so it can never cover the links. The magnifier is its own layer on top, so it stays put while the pill grows and the input fades in behind it.

Below `lg` the hero's copy and image share one grid cell (`grid-area: 1/1`), image behind and copy in front; from `lg` up they become two columns. Both layouts use the same `<Image>` elements with one `sizes` value, so a phone doesn't download a second set of photos.

Review breakdowns are generated, not stored. `distribution()` in `src/lib/reviews.ts` spreads a product's review count over one to five stars on a smooth exponential curve and solves, by bisection, for the curve whose average matches the product's rating. The counts are rounded by largest remainder so the bars always add up to the review count. Reviews you write are added on top.

Order tracking is simulated in `src/lib/tracking.ts`: each step is an offset in seconds from the order time, and a shared one-second clock (`src/lib/use-now.ts`) moves the timeline along.

## Where things are

- `src/app/` holds the route folders, shared layout, global styles, robots rules, icon and fallback pages.
- `src/components/home/`: the landing page sections
- `src/components/product/`: product card, purchase panel, quick view, compare tray and buttons, reviews, recently viewed, drop countdown
- `src/components/cart/`, `checkout/`, `account/`, `shop/`, `compare/`, `help/`: the rest of the pages' pieces
- `src/components/layout/`: header, search, currency switch, announcement strip, footer
- `src/components/ui/`: icons, drawer and modal, toasts, form fields, the rolling price and the marquee
- `src/lib/catalog.ts`: every product; `src/lib/content.ts`: hero slides, collections, articles, help pages and reviews; `src/lib/copy.ts`: all interface text

Content changes don't need a component change. To add a product, add a `make({ ... })` entry to `products` in `src/lib/catalog.ts` with its category, price in baht, colours and sold-out sizes, and it shows up in the shop, search, filters and compare. To add a journal post or a help page, add it to `articles` or `helpPages` in `src/lib/content.ts`.

## License

© 2026 Stride by windyoncloud. All rights reserved.
