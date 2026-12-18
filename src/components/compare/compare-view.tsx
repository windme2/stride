"use client";

import Image from "next/image";
import Link from "next/link";
import { availableSizes, getProduct, purchasable, type Product } from "@/lib/catalog";
import { copy as t } from "@/lib/copy";
import { actions, useHydrated, useStore } from "@/lib/store";
import { openQuickView } from "@/lib/ui-store";
import { Price, Skeleton, Stars } from "../ui/bits";
import { Close } from "../ui/icons";
import { ProductCard } from "../product/product-card";
import { buttonClass } from "../ui/styles";

export function CompareView() {
  const hydrated = useHydrated();
  const slugs = useStore((s) => s.compare);
  const items = slugs.map(getProduct).filter((p): p is Product => Boolean(p));

  if (!hydrated) return <Skeleton />;

  if (items.length < 2) {
    const ideas = purchasable.filter((p) => p.category === "Running" && !slugs.includes(p.slug)).slice(0, 4);
    return (
      <div>
        <div className="rounded-[2rem] border border-dashed border-ink/15 px-6 py-14 text-center">
          <p className="font-display text-3xl uppercase">{t.compare.needMore}</p>
          <p className="mx-auto mt-3 max-w-md text-ink/60">{t.compare.needMoreBody}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {ideas.map((p) => (
            <ProductCard key={p.slug} product={p} animated={false} eager sizes="(min-width: 768px) 25vw, 50vw" />
          ))}
        </div>
      </div>
    );
  }

  const cheapest = Math.min(...items.map((p) => p.price));
  const best = Math.max(...items.map((p) => p.rating));
  const cols = { gridTemplateColumns: `minmax(120px, 0.7fr) repeat(${items.length}, minmax(200px, 1fr))` };
  const rows: { label: string; cell: (p: Product) => React.ReactNode }[] = [
    {
      label: t.compare.rows.price,
      cell: (p) => (
        <div className="flex flex-col items-start gap-1">
          <Price price={p.price} compareAt={p.compareAt} className="font-semibold" />
          {p.price === cheapest && <Badge>{t.compare.bestPrice}</Badge>}
        </div>
      ),
    },
    {
      label: t.compare.rows.rating,
      cell: (p) => (
        <div className="flex flex-col items-start gap-1">
          <span className="flex items-center gap-1.5 text-sm">
            <Stars rating={p.rating} /> {p.rating} <span className="text-ink/45">({p.reviewCount})</span>
          </span>
          {p.rating === best && <Badge>{t.compare.topRated}</Badge>}
        </div>
      ),
    },
    { label: t.compare.rows.category, cell: (p) => t.categories[p.category] },
    { label: t.compare.rows.brand, cell: (p) => p.brand },
    {
      label: t.compare.rows.colours,
      cell: (p) => (
        <ul className="flex gap-1.5">
          {p.colors.map((c) => (
            <li key={c.name} title={c.name} className="relative size-5 rounded-full border border-ink/15" style={{ background: c.hex }}>
              <span className="sr-only">{c.name}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: t.compare.rows.sizes,
      cell: (p) => (
        <div>
          <p className="text-sm font-semibold">{t.compare.sizesInStock(availableSizes(p).length, p.sizes.length)}</p>
          <p className="mt-1 text-xs text-ink/55">{availableSizes(p).join(" · ")}</p>
        </div>
      ),
    },
    {
      label: t.compare.rows.details,
      cell: (p) => (
        <ul className="list-disc space-y-1 pl-4 text-sm text-ink/70">
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="overflow-x-auto pb-4">
      <div className="min-w-fit">
        {/* Product headers */}
        <div className="grid gap-4" style={cols}>
          <div />
          {items.map((p) => (
            <div key={p.slug} className="relative">
              <button
                onClick={() => actions.toggleCompare(p.slug)}
                aria-label={t.compare.remove(p.name)}
                className="absolute top-3 right-3 z-10 grid size-8 place-items-center rounded-full bg-bone/90 transition-colors hover:bg-ink hover:text-bone"
              >
                <Close width={14} height={14} />
              </button>
              <Link href={`/products/${p.slug}`} className="block">
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-sand">
                  <Image src={p.image} alt={p.name} fill loading="eager" sizes="(min-width: 1024px) 25vw, 60vw" className="object-cover" />
                </div>
                <p className="mt-3 font-semibold hover:text-ember">{p.name}</p>
              </Link>
              <button onClick={() => openQuickView(p.slug)} className={`${buttonClass.primary} mt-3 w-full py-3`}>
                {t.product.addToBag}
              </button>
            </div>
          ))}
        </div>

        <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-4 py-5" style={cols}>
              <dt className="text-xs font-bold tracking-[0.18em] text-ink/55 uppercase">{row.label}</dt>
              {items.map((p) => (
                <dd key={p.slug} className="text-sm">
                  {row.cell(p)}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-ember px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-bone uppercase">{children}</span>;
}
