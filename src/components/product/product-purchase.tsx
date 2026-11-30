"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { availableSizes, type Product } from "@/lib/catalog";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { shippingRates } from "@/lib/pricing";
import { actions, useStore } from "@/lib/store";
import { openCart, toast } from "@/lib/ui-store";
import { Bag, Bell, Check, Return, Shield, Truck } from "../ui/icons";
import { Price } from "../ui/bits";
import { Quantity } from "../ui/quantity";
import { CompareButton } from "./compare-button";
import { Countdown, NotifyForm } from "./drop";
import { WishlistButton } from "./wishlist-button";

/**
 * Colour / size / quantity picker and add-to-bag. Used on the product page and
 * inside Quick view (`compact` hides the perks list).
 */
export function ProductPurchase({
  product: p,
  compact = false,
  onAdded,
}: {
  product: Product;
  compact?: boolean;
  onAdded?: () => void;
}) {
  const { currency, format } = useCurrency();
  const [color, setColor] = useState(p.colors[0].name);
  const [size, setSize] = useState<string | null>(null);
  const [wanted, setWanted] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const inStock = availableSizes(p);
  const buyRow = useRef<HTMLDivElement>(null);
  const sizeBlock = useRef<HTMLFieldSetElement>(null);
  const [showBar, setShowBar] = useState(false);

  // Mobile: once the buy row scrolls above the viewport, offer a sticky buy bar.
  useEffect(() => {
    const el = buyRow.current;
    if (compact || !el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [compact]);

  if (p.upcoming) {
    return (
      <div className="mt-8 space-y-6">
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.18em] uppercase">{t.product.dropsIn}</p>
          <Countdown tone="light" />
        </div>
        <NotifyForm slug={p.slug} tone="light" />
        <p className="text-sm text-ink/55">{t.product.dropNote}</p>
      </div>
    );
  }

  const add = () => {
    if (!size) {
      setError(true);
      return;
    }
    actions.addToCart(p.slug, size, color, qty);
    setQty(1);
    onAdded?.();
    openCart();
  };

  return (
    <div className={compact ? "mt-6 space-y-6" : "mt-8 space-y-7"}>
      <fieldset>
        <legend className="mb-3 text-sm">
          <span className="font-semibold">{t.product.colour}:</span> <span className="text-ink/60">{color}</span>
        </legend>
        <div className="flex gap-2">
          {p.colors.map((c) => (
            <label key={c.name} className="relative cursor-pointer" title={c.name}>
              <input
                type="radio"
                name={`color-${p.slug}`}
                value={c.name}
                checked={color === c.name}
                onChange={() => setColor(c.name)}
                className="peer sr-only"
              />
              <span
                className="block size-9 rounded-full border border-ink/15 ring-offset-2 ring-offset-bone transition-shadow peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ember"
                style={{ background: c.hex }}
              />
              <span className="sr-only">{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset ref={sizeBlock} className="scroll-mt-32">
        <div className="mb-3 flex items-center justify-between text-sm">
          <legend className="font-semibold">
            {t.product.size}
            {size && <span className="font-normal text-ink/60"> · {size}</span>}
          </legend>
          <Link href="/help/size-guide" className="text-ink/60 underline underline-offset-4 hover:text-ink">
            {t.product.sizeGuide}
          </Link>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
          {p.sizes.map((s) => {
            if (!inStock.includes(s)) {
              // Sold out: still clickable — offers a back-in-stock alert.
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setWanted(wanted === s ? null : s);
                    setSize(null);
                  }}
                  aria-label={t.restock.sizeLabel(s)}
                  aria-pressed={wanted === s}
                  className={`relative rounded-xl border border-dashed py-3 text-center text-sm font-semibold transition-colors ${
                    wanted === s ? "border-ember text-ember" : "border-ink/15 text-ink/30 hover:border-ink/40 hover:text-ink/50"
                  }`}
                >
                  <span className="line-through">{s}</span>
                  <Bell width={11} height={11} className="absolute top-1 right-1 opacity-70" />
                </button>
              );
            }
            return (
              <label key={s} className="cursor-pointer">
                <input
                  type="radio"
                  name={`size-${p.slug}`}
                  value={s}
                  checked={size === s}
                  onChange={() => {
                    setSize(s);
                    setWanted(null);
                    setError(false);
                  }}
                  className="peer sr-only"
                />
                <span className="block rounded-xl border border-ink/15 py-3 text-center text-sm font-semibold transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bone peer-focus-visible:ring-2 peer-focus-visible:ring-ember hover:border-ink">
                  {s}
                </span>
              </label>
            );
          })}
        </div>
        <AnimatePresence initial={false}>
          {wanted && <RestockPanel key={wanted} slug={p.slug} size={wanted} />}
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="alert"
              className="mt-3 text-sm font-semibold text-ember"
            >
              {t.product.chooseSize}
            </motion.p>
          )}
        </AnimatePresence>
      </fieldset>

      <div ref={buyRow} className="flex items-center gap-2 sm:gap-3">
        <Quantity value={qty} onChange={setQty} />
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={add}
          className="inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-4 text-sm font-semibold whitespace-nowrap text-bone transition-colors hover:bg-ember sm:px-8"
        >
          <Bag width={18} height={18} className="shrink-0 max-[359px]:hidden" /> {t.product.addToBag}
        </motion.button>
        <WishlistButton slug={p.slug} variant="outline" />
      </div>

      <CompareButton slug={p.slug} />

      {!compact && (
        <AnimatePresence>
          {showBar && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-bone/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
            >
              <div className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{p.name}</p>
                  <p className="flex items-center gap-1.5 text-xs text-ink/60">
                    {size && <span>US {size} ·</span>}
                    <Price price={p.price} compareAt={p.compareAt} />
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (size) add();
                    else {
                      sizeBlock.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      setError(true);
                    }
                  }}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-bone transition-colors hover:bg-ember"
                >
                  <Bag width={16} height={16} /> {size ? t.product.addToBag : t.product.selectSizeCta}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {!compact && (
        <ul className="grid gap-3 rounded-3xl bg-sand/60 p-5 text-sm">
          <li className="flex items-center gap-3">
            <Truck width={18} height={18} className="shrink-0 text-ember" />
            {t.product.perkShipping(format(shippingRates[currency].freeOver))}
          </li>
          <li className="flex items-center gap-3">
            <Return width={18} height={18} className="shrink-0 text-ember" /> {t.product.perkReturns}
          </li>
          <li className="flex items-center gap-3">
            <Shield width={18} height={18} className="shrink-0 text-ember" /> {t.product.perkAuthentic}
          </li>
        </ul>
      )}
    </div>
  );
}

function RestockPanel({ slug, size }: { slug: string; size: string }) {
  const account = useStore((s) => s.account);
  const subscribed = useStore((s) => s.restock.includes(`${slug}|${size}`));
  const [email, setEmail] = useState("");
  const value = email || account?.email || "";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    actions.notifyRestock(slug, size);
    toast(t.restock.toast(size));
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="mt-3 rounded-2xl border border-ember/25 bg-ember/5 p-4 text-sm">
        {subscribed ? (
          <p className="flex items-center gap-2 font-semibold">
            <Check width={16} height={16} className="text-ember" /> {t.restock.subscribed(size)}
          </p>
        ) : (
          <>
            <p>
              <b>{t.restock.soldOut(size)}</b> {t.restock.prompt}
            </p>
            <form onSubmit={submit} className="mt-3 flex gap-2">
              <label htmlFor={`restock-${slug}`} className="sr-only">
                {t.common.emailAddress}
              </label>
              <input
                id={`restock-${slug}`}
                type="email"
                value={value}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.drop.yourEmail}
                className="w-full min-w-0 flex-1 rounded-full border border-ink/15 bg-white/80 px-4 py-2.5 outline-none focus:border-ink"
              />
              <button className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 font-semibold text-bone transition-colors hover:bg-ember">
                <Bell width={14} height={14} /> {t.restock.notify}
              </button>
            </form>
          </>
        )}
      </div>
    </motion.div>
  );
}
