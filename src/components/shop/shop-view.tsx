"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { priceIn, type Currency } from "@/lib/money";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  brands,
  categories,
  categorySlug,
  isOnSale,
  purchasable,
  searchProducts,
  type Product,
} from "@/lib/catalog";
import { ProductCard } from "../product/product-card";
import { Drawer } from "../ui/drawer";
import { buttonClass } from "../ui/styles";
import { Close, Sliders } from "../ui/icons";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import type { Copy } from "@/lib/copy";

/* ───────────── filter model (all state lives in the URL) ───────────── */

const tags = [
  { id: "new", test: (p: Product) => p.tag === "New" },
  { id: "bestseller", test: (p: Product) => p.tag === "Best Seller" },
  { id: "limited", test: (p: Product) => p.tag === "Limited" },
  { id: "sale", test: isOnSale },
] as const;

/** Price bands in THB; ids are stable so shared URLs work in both currencies. */
const prices = [
  { id: "under-3000", min: 0, max: 3000 },
  { id: "3000-4500", min: 3000, max: 4500 },
  { id: "4500-6000", min: 4500, max: 6000 },
  { id: "6000-plus", min: 6000, max: Infinity },
];

const sorts = ["featured", "newest", "price-asc", "price-desc", "rating"] as const;

function priceLabel(r: (typeof prices)[number], currency: Currency, fmt: (n: number) => string, t: Copy) {
  const a = fmt(priceIn(r.min, currency));
  const b = fmt(priceIn(r.max, currency));
  if (r.min === 0) return t.shopPage.under(b);
  if (r.max === Infinity) return t.shopPage.over(a);
  return `${a} – ${b}`;
}

const sizes = purchasable[0].sizes;
const brandSlug = (b: string) => b.toLowerCase().replace(/\s+/g, "-");

type Filters = {
  q: string;
  category: string[];
  brand: string[];
  size: string[];
  tag: string[];
  price: string[];
  sort: string;
};

const MULTI = ["category", "brand", "size", "tag", "price"] as const;

function readFilters(sp: URLSearchParams): Filters {
  const list = (k: string) => (sp.get(k) ?? "").split(",").filter(Boolean);
  return {
    q: sp.get("q") ?? "",
    category: list("category"),
    brand: list("brand"),
    size: list("size"),
    tag: list("tag"),
    price: list("price"),
    sort: sp.get("sort") ?? "featured",
  };
}

function apply(f: Filters) {
  let list = searchProducts(f.q, purchasable);
  if (f.category.length) list = list.filter((p) => f.category.includes(categorySlug(p.category)));
  if (f.brand.length) list = list.filter((p) => f.brand.includes(brandSlug(p.brand)));
  if (f.size.length)
    list = list.filter((p) => f.size.some((s) => p.sizes.includes(s) && !p.soldOut.includes(s)));
  if (f.tag.length) list = list.filter((p) => tags.some((tg) => f.tag.includes(tg.id) && tg.test(p)));
  if (f.price.length)
    list = list.filter((p) =>
      prices.some((r) => f.price.includes(r.id) && p.price >= r.min && p.price < r.max),
    );

  const sorted = [...list];
  if (f.sort === "newest") sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  if (f.sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (f.sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  if (f.sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
  return sorted;
}

function titleFor(f: Filters, t: Copy) {
  if (f.q) return t.shopPage.resultsFor(f.q);
  if (f.category.length === 1) {
    const c = categories.find((c) => categorySlug(c) === f.category[0]);
    if (c) return t.categories[c];
  }
  const tag = f.tag.length === 1 ? tags.find((tg) => tg.id === f.tag[0]) : undefined;
  return tag ? t.shopPage.tagFilters[tag.id] : t.shopPage.all;
}

/* ───────────── view ───────────── */

export function ShopView() {
  const { currency, format } = useCurrency();
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);

  const filters = useMemo(() => readFilters(new URLSearchParams(sp.toString())), [sp]);
  const results = useMemo(() => apply(filters), [filters]);
  const activeCount = MULTI.reduce((n, k) => n + filters[k].length, 0);

  const push = (next: URLSearchParams) => {
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggle = (key: (typeof MULTI)[number], value: string) => {
    const next = new URLSearchParams(sp.toString());
    const cur = filters[key];
    const vals = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
    if (vals.length) next.set(key, vals.join(","));
    else next.delete(key);
    push(next);
  };

  const setSort = (id: string) => {
    const next = new URLSearchParams(sp.toString());
    if (id === "featured") next.delete("sort");
    else next.set("sort", id);
    push(next);
  };

  const clearAll = () => {
    const next = new URLSearchParams();
    if (filters.sort !== "featured") next.set("sort", filters.sort);
    push(next);
  };

  const clearSearch = () => {
    const next = new URLSearchParams(sp.toString());
    next.delete("q");
    push(next);
  };

  const chips = [
    ...filters.category.map((v) => {
      const c = categories.find((c) => categorySlug(c) === v);
      return { key: "category" as const, v, label: c ? t.categories[c] : v };
    }),
    ...filters.brand.map((v) => ({ key: "brand" as const, v, label: brands.find((b) => brandSlug(b) === v) ?? v })),
    ...filters.size.map((v) => ({ key: "size" as const, v, label: `US ${v}` })),
    ...filters.tag.map((v) => {
      const tag = tags.find((tg) => tg.id === v);
      return { key: "tag" as const, v, label: tag ? t.shopPage.tagFilters[tag.id] : v };
    }),
    ...filters.price.map((v) => {
      const r = prices.find((p) => p.id === v);
      return { key: "price" as const, v, label: r ? priceLabel(r, currency, format, t) : v };
    }),
  ];

  const panel = (
    <FilterPanel filters={filters} toggle={toggle} priceLabelFor={(r) => priceLabel(r, currency, format, t)} />
  );

  return (
    <div className="container-x pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-6">
        <div>
          <p className="eyebrow">{t.shopPage.eyebrow}</p>
          <h1 className="font-display mt-2 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] uppercase">
            {titleFor(filters, t)}
          </h1>
          <p className="mt-3 text-sm text-ink/55" aria-live="polite">
            {t.common.styles(results.length)}
            {filters.q && (
              <button onClick={clearSearch} className="ml-3 font-semibold text-ink underline underline-offset-4">
                {t.shopPage.clearSearch}
              </button>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2 max-sm:w-full">
          <button
            onClick={() => setDrawer(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold lg:hidden"
          >
            <Sliders width={16} height={16} /> {t.shopPage.filters}{activeCount > 0 && ` (${activeCount})`}
          </button>
          <label className="flex min-w-0 items-center gap-2 text-sm max-sm:flex-1">
            <span className="text-ink/55 max-sm:sr-only">{t.shopPage.sortBy}</span>
            <select
              value={filters.sort}
              onChange={(e) => setSort(e.target.value)}
              className="min-w-0 rounded-full border border-ink/15 bg-white/70 px-4 py-2.5 text-sm font-semibold outline-none focus:border-ink max-sm:w-full"
            >
              {sorts.map((s) => (
                <option key={s} value={s}>
                  {t.shopPage.sorts[s]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {chips.map((c) => (
            <button
              key={`${c.key}-${c.v}`}
              onClick={() => toggle(c.key, c.v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-bone hover:bg-ember"
              aria-label={t.shopPage.removeFilter(c.label)}
            >
              {c.label} <Close width={12} height={12} />
            </button>
          ))}
          <button onClick={clearAll} className="px-2 text-xs font-semibold text-ink/60 underline underline-offset-4 hover:text-ink">
            {t.shopPage.clearAll}
          </button>
        </div>
      )}

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden lg:block" aria-label={t.shopPage.filters}>
          {panel}
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-ink/15 px-6 py-20 text-center">
              <p className="font-display text-3xl uppercase">{t.shopPage.noMatches}</p>
              <p className="mx-auto mt-3 max-w-sm text-ink/60">
                {t.shopPage.noMatchesBody}
              </p>
              <button onClick={() => push(new URLSearchParams())} className={`${buttonClass.primary} mt-8`}>
                {t.shopPage.reset}
              </button>
            </div>
          ) : (
            // Keyed by the query so "Load more" resets whenever filters change.
            <ResultsGrid key={sp.toString()} results={results} />
          )}
        </div>
      </div>

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        title={t.shopPage.filters}
        side="left"
        footer={
          <div className="flex gap-3">
            <button onClick={clearAll} className={`${buttonClass.secondary} flex-1 py-3.5`}>
              {t.shopPage.clear}
            </button>
            <button onClick={() => setDrawer(false)} className={`${buttonClass.primary} flex-[2] py-3.5`}>
              {t.shopPage.showResults(results.length)}
            </button>
          </div>
        }
      >
        <div className="px-6 py-4">{panel}</div>
      </Drawer>
    </div>
  );
}

const PAGE_SIZE = 12;

function ResultsGrid({ results }: { results: Product[] }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const shown = results.slice(0, limit);
  const remaining = results.length - shown.length;

  return (
    <>
      <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {/* The first row (up to four cards on wide screens) is above the fold. */}
          {shown.map((p, i) => (
            <ProductCard
              key={p.slug}
              product={p}
              eager={i < 4}
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length > PAGE_SIZE && (
        <div className="mx-auto mt-16 flex max-w-xs flex-col items-center gap-4 text-center">
          <p className="text-sm text-ink/60" aria-live="polite">
            {t.shopPage.showing(shown.length, results.length)}
          </p>
          <div className="h-1 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-ink transition-[width] duration-500"
              style={{ width: `${(shown.length / results.length) * 100}%` }}
            />
          </div>
          {remaining > 0 && (
            <button onClick={() => setLimit((n) => n + PAGE_SIZE)} className={`${buttonClass.secondary} w-full`}>
              {t.shopPage.loadMore(Math.min(PAGE_SIZE, remaining))}
            </button>
          )}
        </div>
      )}
    </>
  );
}

function FilterPanel({
  filters,
  toggle,
  priceLabelFor,
}: {
  filters: Filters;
  toggle: (key: (typeof MULTI)[number], value: string) => void;
  priceLabelFor: (r: (typeof prices)[number]) => string;
}) {
  const g = t.shopPage.groups;
  return (
    <div className="divide-y divide-ink/10">
      <Group title={g.category}>
        {categories.map((c) => (
          <Check key={c} label={t.categories[c]} checked={filters.category.includes(categorySlug(c))} onChange={() => toggle("category", categorySlug(c))} />
        ))}
      </Group>
      <Group title={g.collection}>
        {tags.map((tg) => (
          <Check key={tg.id} label={t.shopPage.tagFilters[tg.id]} checked={filters.tag.includes(tg.id)} onChange={() => toggle("tag", tg.id)} />
        ))}
      </Group>
      <Group title={g.brand}>
        {brands.map((b) => (
          <Check key={b} label={b} checked={filters.brand.includes(brandSlug(b))} onChange={() => toggle("brand", brandSlug(b))} />
        ))}
      </Group>
      <Group title={g.price}>
        {prices.map((p) => (
          <Check key={p.id} label={priceLabelFor(p)} checked={filters.price.includes(p.id)} onChange={() => toggle("price", p.id)} />
        ))}
      </Group>
      <Group title={g.size}>
        <div className="grid grid-cols-4 gap-1.5">
          {sizes.map((s) => {
            const on = filters.size.includes(s);
            return (
              <button
                key={s}
                aria-pressed={on}
                onClick={() => toggle("size", s)}
                className={`rounded-xl border py-2 text-xs font-semibold transition-colors ${
                  on ? "border-ink bg-ink text-bone" : "border-ink/15 hover:border-ink"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </Group>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="py-5 first:pt-0">
      <fieldset>
        <legend className="mb-3 text-xs font-bold tracking-[0.18em] uppercase">{title}</legend>
        <div className="space-y-2">{children}</div>
      </fieldset>
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 accent-ink" />
      {label}
    </label>
  );
}

export function ShopFallback() {
  return (
    <div className="container-x pb-24" aria-busy="true">
      <div className="h-24 w-72 animate-pulse rounded-2xl bg-sand" />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-square animate-pulse rounded-3xl bg-sand" />
        ))}
      </div>
    </div>
  );
}
