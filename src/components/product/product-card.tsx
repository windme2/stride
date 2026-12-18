"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { availableSizes, isOnSale, type Product } from "@/lib/catalog";
import { actions } from "@/lib/store";
import { openCart, openQuickView } from "@/lib/ui-store";
import { Price } from "../ui/bits";
import { Close, Eye, Plus } from "../ui/icons";
import { CompareIconButton } from "./compare-button";
import Link from "next/link";
import { WishlistButton } from "./wishlist-button";
import { copy as t } from "@/lib/copy";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProductCard({
  product: p,
  sizes = "(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw",
  animated = true,
  eager = false,
}: {
  product: Product;
  sizes?: string;
  animated?: boolean;
  /** Load the image straight away: for cards above the fold. */
  eager?: boolean;
}) {
  const [picking, setPicking] = useState(false);
  const href = `/products/${p.slug}`;
  const tag = p.upcoming ? "Soon" : isOnSale(p) ? "Sale" : p.tag;
  const accent = tag === "Limited" || tag === "Sale" || tag === "Soon";
  const inStock = availableSizes(p);

  const add = (size: string) => {
    actions.addToCart(p.slug, size, p.colors[0].name);
    setPicking(false);
    openCart();
  };

  return (
    <motion.article
      layout={animated}
      initial={animated ? { opacity: 0, scale: 0.94, y: 20 } : false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, ease }}
      className="group relative"
    >
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-sand">
        <Link href={href} aria-label={p.name} className="absolute inset-0">
          <Image
            src={p.image}
            alt=""
            fill
            sizes={sizes}
            loading={eager ? "eager" : undefined}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
          />
        </Link>

        {tag && (
          <span
            className={`pointer-events-none absolute top-3 left-3 max-w-[calc(100%-4.25rem)] rounded-2xl px-3 py-1 text-[10px] leading-tight font-bold tracking-wider uppercase max-sm:px-2.5 max-sm:tracking-wide ${
              accent ? "bg-ember text-bone" : "bg-bone text-ink"
            }`}
          >
            {t.tags[tag]}
          </span>
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <WishlistButton slug={p.slug} />
          {/* Extra actions slide in on hover / keyboard focus (desktop). */}
          <div className="flex flex-col gap-1.5 transition-all duration-300 max-md:hidden md:translate-x-2 md:opacity-0 md:group-focus-within:translate-x-0 md:group-focus-within:opacity-100 md:group-hover:translate-x-0 md:group-hover:opacity-100">
            {!p.upcoming && (
              <button
                type="button"
                onClick={() => openQuickView(p.slug)}
                aria-label={t.quickView.open(p.name)}
                title={t.quickView.title}
                className="grid size-9 place-items-center rounded-full bg-bone/80 text-ink backdrop-blur-md transition-colors hover:bg-bone"
              >
                <Eye width={16} height={16} />
              </button>
            )}
            <CompareIconButton slug={p.slug} />
          </div>
        </div>

        {/* Quick add — always visible on touch screens, on hover/focus elsewhere */}
        <div className="absolute inset-x-3 bottom-3 translate-y-[130%] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-focus-within:translate-y-0 group-hover:translate-y-0 max-md:translate-y-0">
          {p.upcoming ? (
            <Link
              href={href}
              className="flex w-full items-center justify-center rounded-full bg-ink py-3 text-xs font-semibold text-bone transition-colors hover:bg-ember"
            >
              {t.product.getNotified}
            </Link>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              {picking ? (
                <motion.div
                  key="sizes"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-bone/95 p-2.5 shadow-lg backdrop-blur-md"
                >
                  <div className="mb-2 flex items-center justify-between px-1">
                    <p className="text-[11px] font-semibold tracking-wider uppercase">
                      {t.product.selectSize}
                    </p>
                    <button
                      onClick={() => setPicking(false)}
                      aria-label={t.product.closeSizes}
                      className="grid size-6 place-items-center rounded-full hover:bg-ink/5"
                    >
                      <Close width={14} height={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {p.sizes.map((s) => {
                      const out = !inStock.includes(s);
                      return (
                        <button
                          key={s}
                          disabled={out}
                          onClick={() => add(s)}
                          aria-label={`US ${s}${out ? `, ${t.product.soldOut}` : ""}`}
                          className="rounded-lg py-1.5 text-xs font-semibold transition-colors hover:bg-ink hover:text-bone disabled:cursor-not-allowed disabled:text-ink/25 disabled:line-through disabled:hover:bg-transparent"
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.button
                  key="add"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setPicking(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 text-xs font-semibold text-bone transition-colors hover:bg-ember"
                >
                  <Plus width={14} height={14} />
                  {t.product.quickAdd}
                </motion.button>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-2 px-1">
        <div className="min-w-0">
          <p className="truncate text-[11px] tracking-wider text-ink/45 uppercase">
            {p.brand} · {t.categories[p.category]}
          </p>
          <h3 className="mt-1 line-clamp-2 font-semibold md:line-clamp-1">
            <Link href={href} className="hover:text-ember">
              {p.name}
            </Link>
          </h3>
        </div>
        <Price price={p.price} compareAt={p.compareAt} className="shrink-0 font-semibold" />
      </div>
      <ul className="mt-3 flex gap-1.5 px-1" aria-label={t.product.colours}>
        {p.colors.map((c) => (
          <li
            key={c.name}
            title={c.name}
            className="relative size-3.5 rounded-full border border-ink/15"
            style={{ background: c.hex }}
          >
            <span className="sr-only">{c.name}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
