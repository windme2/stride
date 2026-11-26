"use client";

import { useCart, useHydrated } from "@/lib/store";
import { EmptyState, Skeleton } from "../ui/bits";
import { ArrowRight, Lock } from "../ui/icons";
import Link from "next/link";
import { buttonClass } from "../ui/styles";
import { CartLineItem, FreeShippingBar, PromoForm, SummaryRows } from "./cart-parts";
import { copy as t } from "@/lib/copy";

export function CartPageView() {
  const hydrated = useHydrated();
  const cart = useCart();

  if (!hydrated) return <Skeleton />;

  if (cart.items.length === 0) {
    return <EmptyState title={t.cart.empty} body={t.cart.emptyPage} action={{ label: t.cart.startShopping, href: "/shop" }} />;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <section className="lg:col-span-7" aria-label={t.cart.items}>
        <FreeShippingBar remaining={cart.toFreeShipping} freeOver={cart.freeOver} />
        <ul className="mt-2 divide-y divide-ink/10">
          {cart.items.map((item) => (
            <CartLineItem key={item.key} item={item} />
          ))}
        </ul>
      </section>

      <aside className="lg:col-span-5">
        <div className="space-y-5 rounded-[2rem] bg-sand/60 p-6 md:p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-3xl uppercase">{t.cart.summary}</h2>
          <PromoForm />
          <SummaryRows {...cart} shippingLabel={t.cart.standardShipping} />
          <Link href="/checkout" className={`${buttonClass.primary} w-full`}>
            {t.cart.checkout} <ArrowRight width={16} height={16} />
          </Link>
          <p className="flex items-center justify-center gap-2 text-center text-xs text-ink/50">
            <Lock width={14} height={14} className="shrink-0" /> {t.cart.secure}
          </p>
        </div>
      </aside>
    </div>
  );
}
