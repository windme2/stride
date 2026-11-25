"use client";

import { useEffect } from "react";
import { getProduct, type Product } from "@/lib/catalog";
import { copy as t } from "@/lib/copy";
import { actions, useHydrated, useStore } from "@/lib/store";
import { ProductCard } from "./product-card";

/** Records a product-page visit (renders nothing). */
export function TrackView({ slug }: { slug: string }) {
  useEffect(() => {
    actions.trackView(slug);
  }, [slug]);
  return null;
}

/** Horizontal rail of recently viewed products; hidden when there's nothing to show. */
export function RecentlyViewed({ exclude, className = "" }: { exclude?: string; className?: string }) {
  const hydrated = useHydrated();
  const recent = useStore((s) => s.recent);
  const items = recent
    .filter((s) => s !== exclude)
    .map(getProduct)
    .filter((p): p is Product => Boolean(p))
    .slice(0, 8);

  if (!hydrated || items.length === 0) return null;

  return (
    <section className={`container-x ${className}`} aria-labelledby="recent-heading">
      <div className="flex items-end justify-between gap-4">
        <h2 id="recent-heading" className="font-display text-4xl uppercase md:text-5xl">
          {t.recent.title}
        </h2>
        <button onClick={() => actions.clearRecent()} className="text-sm font-semibold text-ink/55 underline-offset-4 hover:text-ink hover:underline">
          {t.recent.clear}
        </button>
      </div>
      <div className="-mx-1 mt-8 flex snap-x gap-4 overflow-x-auto px-1 pb-4 [scrollbar-width:thin]">
        {items.map((p) => (
          <div key={p.slug} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-[22%] xl:w-[18%]">
            <ProductCard product={p} animated={false} sizes="(min-width: 1280px) 18vw, (min-width: 640px) 30vw, 46vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
