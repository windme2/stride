"use client";

import type { ReactNode } from "react";
import { ChevronRight, Star } from "./icons";
import Link from "next/link";
import { buttonClass } from "./styles";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { RollingPrice } from "./rolling-price";

/** Catalogue price (THB) shown in the active currency, with sale styling. */
export function Price({
  price,
  compareAt,
  className = "",
}: {
  price: number;
  compareAt?: number;
  className?: string;
}) {
  const { money } = useCurrency();
  const sale = compareAt !== undefined && compareAt > price;
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <RollingPrice text={money(price)} className={sale ? "text-ember" : ""} />
      {sale && (
        <s className="text-[0.85em] font-normal text-ink/40">
          <span className="sr-only">{t.product.was} </span>
          {money(compareAt)}
        </s>
      )}
    </span>
  );
}

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex text-ember" aria-label={t.product.outOf5(rating)} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} width={size} height={size} className={i < Math.round(rating) ? "" : "text-ink/15"} />
      ))}
    </span>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-ink/50">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight width={12} height={12} />}
            {it.href ? (
              <Link href={it.href} className="hover:text-ink">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink/80">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="container-x pt-10 pb-8 md:pt-16 md:pb-12">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="font-display mt-3 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] uppercase">{title}</h1>
      {children}
    </header>
  );
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="rounded-[2rem] border border-dashed border-ink/15 px-6 py-20 text-center">
      <p className="font-display text-3xl uppercase">{title}</p>
      <p className="mx-auto mt-3 max-w-sm text-ink/60">{body}</p>
      {action && (
        <Link href={action.href} className={`${buttonClass.primary} mt-8`}>
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function Skeleton({ className = "h-96" }: { className?: string }) {
  return <div className={`animate-pulse rounded-[2rem] bg-sand ${className}`} aria-busy="true" />;
}
