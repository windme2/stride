"use client";

import Image from "next/image";
import { purchasable, type Category } from "@/lib/catalog";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { openQuickView } from "@/lib/ui-store";
import { Plus } from "../ui/icons";

/**
 * Suggests three styles not already in the bag: same categories as the bag
 * first, then best sellers and top-rated pairs.
 */
export function suggestFor(inBag: string[], categories: Category[], limit = 3) {
  return purchasable
    .filter((p) => !inBag.includes(p.slug))
    .map((p) => ({
      p,
      score: (categories.includes(p.category) ? 3 : 0) + (p.tag === "Best Seller" ? 1.5 : 0) + p.rating,
    }))
    .sort((a, b) => b.score - a.score || a.p.slug.localeCompare(b.p.slug))
    .slice(0, limit)
    .map((x) => x.p);
}

export function CompleteTheLook({ inBag, categories }: { inBag: string[]; categories: Category[] }) {
  const { money } = useCurrency();
  const items = suggestFor(inBag, categories);
  if (items.length === 0) return null;

  return (
    <section className="mt-2 border-t border-ink/10 pt-5 pb-6" aria-labelledby="ctl-heading">
      <h3 id="ctl-heading" className="eyebrow mb-3">
        {t.upsell.title}
      </h3>
      <ul className="space-y-2">
        {items.map((p) => (
          <li key={p.slug} className="flex items-center gap-3 rounded-2xl bg-sand/50 p-2 pr-3">
            <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-sand">
              <Image src={p.image} alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{p.name}</span>
              <span className="text-xs text-ink/55">{money(p.price)}</span>
            </span>
            <button
              onClick={() => openQuickView(p.slug)}
              aria-label={t.quickView.open(p.name)}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink/15 px-3 py-1.5 text-xs font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-bone"
            >
              <Plus width={12} height={12} /> {t.upsell.add}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
