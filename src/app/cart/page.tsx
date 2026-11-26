import type { Metadata } from "next";
import { CartPageView } from "@/components/cart/cart-page";
import { PageHeader } from "@/components/ui/bits";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.cart.pageTitle, robots: { index: false } };

export default async function CartPage() {
  return (
    <>
      <PageHeader eyebrow={t.common.shop} title={t.cart.pageTitle} />
      <div className="container-x pb-24">
        <CartPageView />
      </div>
    </>
  );
}
