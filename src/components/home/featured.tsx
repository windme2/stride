"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { isOnSale, purchasable, type Product } from "@/lib/catalog";
import { ProductCard } from "../product/product-card";
import { ArrowRight } from "../ui/icons";
import Link from "next/link";
import { SectionHeader } from "../ui/reveal";
import { copy as t } from "@/lib/copy";

type FilterId = "all" | "new" | "bestseller" | "limited" | "sale" | "Running" | "Basketball" | "Skate";

const filters: { id: FilterId; test: (p: Product) => boolean }[] = [
  { id: "all", test: () => true },
  { id: "new", test: (p) => p.tag === "New" },
  { id: "bestseller", test: (p) => p.tag === "Best Seller" },
  { id: "limited", test: (p) => p.tag === "Limited" },
  { id: "sale", test: isOnSale },
  { id: "Running", test: (p) => p.category === "Running" },
  { id: "Basketball", test: (p) => p.category === "Basketball" },
  { id: "Skate", test: (p) => p.category === "Skate" },
];

const FEATURED_LIMIT = 10;

export function Featured() {
  const [active, setActive] = useState<FilterId>("all");
  const filter = filters.find((f) => f.id === active)!;
  const list = purchasable.filter(filter.test).slice(0, FEATURED_LIMIT);
  const label = (id: FilterId) =>
    id in t.home.featuredFilters
      ? t.home.featuredFilters[id as keyof typeof t.home.featuredFilters]
      : t.categories[id as "Running" | "Basketball" | "Skate"];

  return (
    <section id="shop" className="container-x py-24 md:py-36">
      <SectionHeader
        eyebrow={t.home.featuredEyebrow}
        title={t.home.featuredTitle}
        action={
          <Link href="/shop" className="group inline-flex items-center gap-2 text-sm font-semibold">
            {t.home.shopAllStyles(purchasable.length)}
            <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />

      <LayoutGroup>
        <div role="group" aria-label={t.home.filterLabel} className="-mx-1 mt-10 flex gap-1 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
          {filters.map((f) => (
            <button
              key={f.id}
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                active === f.id ? "text-bone" : "text-ink/60 hover:text-ink"
              }`}
            >
              {active === f.id && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{label(f.id)}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  );
}
