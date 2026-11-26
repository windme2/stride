"use client";

import { useCart } from "@/lib/store";
import { closeCart, useUI } from "@/lib/ui-store";
import { Drawer } from "../ui/drawer";
import { ArrowRight } from "../ui/icons";
import Link from "next/link";
import { buttonClass } from "../ui/styles";
import { CartLineItem, FreeShippingBar, SummaryRows } from "./cart-parts";
import { CompleteTheLook } from "./upsell";
import { copy as t } from "@/lib/copy";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const cart = useCart();

  return (
    <Drawer
      open={open}
      onClose={closeCart}
      title={t.cart.title(cart.count)}
      footer={
        cart.items.length > 0 ? (
          <div className="space-y-4">
            <SummaryRows {...cart} shippingLabel={t.cart.standardShipping} />
            <Link href="/checkout" onClick={closeCart} className={`${buttonClass.primary} w-full`}>
              {t.cart.checkout} <ArrowRight width={16} height={16} />
            </Link>
            <Link href="/cart" onClick={closeCart} className={`${buttonClass.secondary} w-full py-3`}>
              {t.cart.viewBag}
            </Link>
          </div>
        ) : null
      }
    >
      {cart.items.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="font-display text-3xl uppercase">{t.cart.empty}</p>
          <p className="mt-2 text-sm text-ink/60">{t.cart.emptyDrawer}</p>
          <Link href="/shop" onClick={closeCart} className={`${buttonClass.primary} mt-8`}>
            {t.cart.startShopping}
          </Link>
        </div>
      ) : (
        <div className="px-6 pt-5">
          <FreeShippingBar remaining={cart.toFreeShipping} freeOver={cart.freeOver} />
          <ul className="divide-y divide-ink/10">
            {cart.items.map((item) => (
              <CartLineItem key={item.key} item={item} onNavigate={closeCart} compact />
            ))}
          </ul>
          <CompleteTheLook
            inBag={cart.items.map((i) => i.slug)}
            categories={[...new Set(cart.items.map((i) => i.product.category))]}
          />
        </div>
      )}
    </Drawer>
  );
}
