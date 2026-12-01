# Stride

### A sneaker store you can shop end to end, from the first scroll to the courier knocking.

Stride is a demo storefront for a sneaker shop in Bangkok. It is built to feel like the real thing: 48 styles across seven categories, a bag that remembers you, a checkout that takes a sign-in or a guest, and an order you can watch move from "placed" to "delivered". Prices switch between US dollars and Thai baht with a little odometer roll. Nothing leaves the browser; the bag, wishlist, orders, reviews and account all live in `localStorage`, and no payment is ever taken.

![Hero](docs/hero.jpg)

| Quick view | Compare | Order tracking |
| --- | --- | --- |
| ![Quick view modal with sizes and add to bag](docs/quick-view.jpg) | ![Three high-tops compared side by side](docs/compare.jpg) | ![Order timeline at the Shipped step](docs/tracking.jpg) |

## Features

- On a desktop the hero is a split: the headline on the left, a carousel of featured pairs on the right with thumbnails, a progress line and a slowly turning "100% authentic" badge. Below the `lg` breakpoint the photo becomes the background of a single card, the copy sits on a dark scrim so it stays readable on any shot, and you swipe or tap the dots to change pairs.
- A strip of shop promises runs along the top. When you switch currency the free-shipping amount rolls to the new figure without the strip ever pausing or jumping.
- The header keeps the logo and links on the left and the tools on the right. On a desktop the magnifier sits next to the USD / THB toggle and grows leftwards into a search field, stopping before the menu. Suggestions show the photo, brand and price as you type. On phones and tablets search is a plain field under the header.
- USD / THB toggle: every price on the page rolls digit by digit, right-most first. Bag totals roll too when you change a quantity.
- The shop filters by category, collection, brand, price band and size, sorts five ways, and keeps everything in the URL so a filtered view can be shared. It loads twelve styles at a time.
- Product cards slide up a size picker for quick add. On hover they also offer **Quick view** (pick colour, size and quantity in a modal without leaving the page) and **Compare**.
- **Compare** up to three styles. A tray follows you around the site; the compare page lines them up by price, rating, colours, sizes in stock and details, and marks the best price and the top-rated pair.
- Product pages: crossed-out sizes are sold out, and tapping one offers a back-in-stock email. Reviews come with a star breakdown you can click to filter, and you can write your own. On phones a buy bar slides up once the Add to bag button scrolls away.
- The bag drawer shows how far you are from free shipping and suggests three pairs to **complete the look**. Promo codes `WELCOME10` and `FREESHIP` work.
- Checkout opens with a choice: sign in (or one tap on "Use demo account") or carry on as a guest. Every field is optional; anything left blank is filled with sample details, and a field only complains if you type something that can't be right.
- **Order tracking** at `/track`: five steps from placed to delivered, a courier number and an estimate. The demo squeezes the journey into about three minutes so you can watch it move.
- Recently viewed pairs follow you onto the home page and every product page. Limited drops count down to Friday 10:00 Bangkok time with a "notify me" form. There is also a journal, an about page, a help centre with FAQs, a size chart and a contact form, and an account page with order history.
- Footer links sit in three columns on phones so the page doesn't run on. "Reset demo data" in the footer clears everything before you show the site to someone new.

![Catalog](docs/catalog.jpg)

## Stack

Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS v4 and Motion for the animation. Headings are set in Anton and body text in Manrope. Photos come from Unsplash.

The brands (Heritage, Courtside, Northway, Stride Lab) and every product name are made up. Some Unsplash photos show real shoes, logos included; they are there to make the demo look lived-in, and the site is a showcase, not a shop that sells anything.

## Running it

Needs Node 22.12+ (the app alone runs on 20.9+, the Vitest tests need 22.12).

```bash
npm install
npm run dev
```

`npm run build && npm start` for a production build, `npm run lint` to lint, `npm test` to run the unit tests. The tests cover the money and pricing rules, the review breakdown and the tracking timeline in `src/lib/__tests__/`.

Most pages build as static HTML; the shop grid, product pages, journal posts and help pages are pre-rendered too. On those `[slug]` routes the page reads `params` inside a `<Suspense>` boundary with a skeleton fallback, so the route's App Shell doesn't depend on the URL and Partial Prefetching can show it instantly when you follow a link. `/help` redirects to the FAQ from `next.config.ts`. The only setting is `SITE_URL`, the site's public address (for example `SITE_URL=https://stride.example.com`), used for link previews, the sitemap and product structured data. On Vercel you can leave it out, because the project URL is used instead.

## Notes

Prices are stored once, in baht. US dollars are a regional price list derived at a fixed rate and rounded to whole dollars (`src/lib/money.ts`), and shipping thresholds are set per currency (`src/lib/pricing.ts`). An order keeps the currency it was placed in, so switching to USD later doesn't rewrite a baht receipt.

The rolling price (`src/components/ui/rolling-price.tsx`) is plain CSS. Each digit is a 0–9 column in a one-line window, moved with `translateY`. On a currency switch the columns get a new key, remount and play a `price-roll` keyframe from zero, staggered from the right. The keyframe only has a `from` and uses `animation-fill-mode: backwards`, so once it finishes the column falls back to its transition and later changes in the same currency (a bag total going up) roll smoothly instead of snapping. An earlier version animated each digit with Motion; with a few hundred digits on the page, a switch stalled the main thread for a moment, so it moved to CSS.

The announcement strip is a CSS marquee (two copies, `translateX(0 → -50%)`), which runs on the compositor and keeps going while React re-renders. A percentage-based loop jumps if its width changes, so the free-shipping amount sits in a slot as wide as the longest amount in any currency: an `inline-grid` stacks every currency's figure invisibly in one cell with the visible price on top.

The bag, wishlist, orders, reviews, compare list and account live in a small external store (`src/lib/store.ts`) read through `useSyncExternalStore`. The server snapshot is always empty, so the pre-rendered HTML and the first client render match and the saved state appears right after hydration. Components only call the hooks and `actions`, so wiring a real backend means replacing those action bodies.

The desktop search box lives in a `flex-1` slot between the menu and the currency toggle. Opening it springs the pill's width to 100% of that slot (capped at 420px), so it can never cover the links. The magnifier is its own layer on top, so it stays put while the pill grows and the input fades in behind it.

Below `lg` the hero's copy and image share one grid cell (`grid-area: 1/1`), image behind and copy in front; from `lg` up they become two columns. Both layouts use the same `<Image>` elements with one `sizes` value, so a phone doesn't download a second set of photos.

Review breakdowns are generated, not stored. `distribution()` in `src/lib/reviews.ts` spreads a product's review count over one to five stars on a smooth exponential curve and solves, by bisection, for the curve whose average matches the product's rating. The counts are rounded by largest remainder so the bars always add up to the review count. Reviews you write are added on top.

Order tracking is simulated in `src/lib/tracking.ts`: each step is an offset in seconds from the order time, and a shared one-second clock (`src/lib/use-now.ts`) moves the timeline along.

## Where things are

- `src/app/`: one folder per route (`shop`, `products/[slug]`, `cart`, `checkout`, `track`, `compare`, `account`, `wishlist`, `journal`, `about`, `help`), plus the layout, global styles, `sitemap.ts`, `robots.ts`, `icon.svg`, `not-found.tsx` and `error.tsx`
- `src/components/home/`: the landing page sections
- `src/components/product/`: product card, purchase panel, quick view, compare tray and buttons, reviews, recently viewed, drop countdown
- `src/components/cart/`, `checkout/`, `account/`, `shop/`, `compare/`, `help/`: the rest of the pages' pieces
- `src/components/layout/`: header, search, currency switch, announcement strip, footer
- `src/components/ui/`: icons, drawer and modal, toasts, form fields, the rolling price and the marquee
- `src/lib/catalog.ts`: every product; `src/lib/content.ts`: hero slides, collections, articles, help pages and reviews; `src/lib/copy.ts`: all interface text

Content changes don't need a component change. To add a product, add a `make({ ... })` entry to `products` in `src/lib/catalog.ts` with its category, price in baht, colours and sold-out sizes, and it shows up in the shop, search, filters and compare. To add a journal post or a help page, add it to `articles` or `helpPages` in `src/lib/content.ts`.

## License

© 2026 Stride by windyoncloud. All rights reserved.
