"use client";

import Image from "next/image";
import { useState } from "react";
import { actions, type CartItem, useStore } from "@/lib/store";
import { findPromo } from "@/lib/pricing";
import { Trash, Truck } from "../ui/icons";
import Link from "next/link";
import { Quantity } from "../ui/quantity";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { RollingPrice } from "../ui/rolling-price";

export function CartLineItem({
  item,
  onNavigate,
  compact = false,
}: {
  item: CartItem;
  onNavigate?: () => void;
  compact?: boolean;
}) {
  const { format } = useCurrency();
  const p = item.product;
  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/products/${p.slug}`}
        onClick={onNavigate}
        className={`relative shrink-0 overflow-hidden rounded-2xl bg-sand ${compact ? "size-20" : "size-24 md:size-32"}`}
      >
        <Image src={p.image} alt={p.name} fill sizes="128px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/products/${p.slug}`} onClick={onNavigate} className="block truncate font-semibold hover:text-ember">
              {p.name}
            </Link>
            <p className="mt-0.5 text-xs text-ink/55">
              {item.color} · US {item.size}
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold"><RollingPrice text={format(item.line)} /></p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <Quantity size="sm" value={item.qty} onChange={(n) => actions.setQty(item.key, n)} label={t.product.quantityFor(p.name)} />
          <button
            onClick={() => actions.removeLine(item.key)}
            className="inline-flex items-center gap-1.5 text-xs text-ink/55 transition-colors hover:text-ember"
          >
            <Trash width={14} height={14} /> {t.cart.remove}
          </button>
        </div>
      </div>
    </li>
  );
}

export function FreeShippingBar({ remaining, freeOver }: { remaining: number; freeOver: number }) {
  const { format } = useCurrency();
  const pct = Math.min(100, ((freeOver - remaining) / freeOver) * 100);
  return (
    <div className="rounded-2xl bg-sand/70 p-4">
      <p className="flex items-center gap-2 text-sm">
        <Truck width={18} height={18} className="shrink-0 text-ember" />
        {remaining > 0 ? (
          <span>{t.cart.spendMore(format(remaining))}</span>
        ) : (
          <span className="font-semibold">{t.cart.unlocked}</span>
        )}
      </p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-ember transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function PromoForm() {
  const promo = findPromo(useStore((s) => s.promo));
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  if (promo) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-dashed border-ember/50 px-4 py-3 text-sm">
        <span>{t.cart.applied(promo.code)}</span>
        <button type="button" onClick={() => actions.removePromo()} className="text-xs font-semibold text-ink/55 hover:text-ember">
          {t.cart.remove}
        </button>
      </div>
    );
  }

  // Not a <form>: this field also sits inside the checkout form, and forms can't nest.
  const apply = () => {
    if (!code.trim()) return;
    if (actions.applyPromo(code)) {
      setCode("");
      setError("");
    } else setError(t.cart.invalidPromo);
  };

  return (
    <div role="group" aria-label={t.cart.promo}>
      <label htmlFor="promo" className="sr-only">
        {t.cart.promo}
      </label>
      <div className="flex gap-2">
        <input
          id="promo"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError("");
          }}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            apply();
          }}
          placeholder={t.cart.promo}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "promo-err" : undefined}
          className="w-full min-w-0 flex-1 rounded-full border border-ink/15 bg-white/70 px-4 py-2.5 text-sm uppercase outline-none placeholder:normal-case focus:border-ink"
        />
        <button type="button" onClick={apply} className="rounded-full border border-ink px-5 text-sm font-semibold transition-colors hover:bg-ink hover:text-bone">
          {t.cart.apply}
        </button>
      </div>
      {error && (
        <p id="promo-err" className="mt-2 text-xs text-ember">
          {error}
        </p>
      )}
    </div>
  );
}

/** Amounts are already in `currency`. */
export function SummaryRows({
  subtotal,
  discount,
  shipping,
  total,
  currency,
  shippingLabel,
}: {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  currency: "THB" | "USD";
  shippingLabel?: string;
}) {
  const { format } = useCurrency();
  const f = (n: number) => <RollingPrice text={format(n, currency)} />;
  return (
    <dl className="space-y-2.5 text-sm">
      <div className="flex justify-between">
        <dt className="text-ink/60">{t.cart.subtotal}</dt>
        <dd>{f(subtotal)}</dd>
      </div>
      {discount > 0 && (
        <div className="flex justify-between text-ember">
          <dt>{t.cart.discount}</dt>
          <dd>−{f(discount)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-ink/60">{shippingLabel ?? t.cart.shipping}</dt>
        <dd>{shipping === 0 ? t.cart.free : f(shipping)}</dd>
      </div>
      <div className="flex justify-between border-t border-ink/10 pt-3 text-base font-bold">
        <dt>{t.cart.total}</dt>
        <dd>{f(total)}</dd>
      </div>
    </dl>
  );
}
