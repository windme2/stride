import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopFallback, ShopView } from "@/components/shop/shop-view";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = {
    title: t.shopPage.metaTitle,
    description: t.shopPage.metaDescription,
  };

export default function ShopPage() {
  return (
    <div className="pt-10 md:pt-14">
      {/* Filters live in the URL, so the grid renders on the client inside Suspense. */}
      <Suspense fallback={<ShopFallback />}>
        <ShopView />
      </Suspense>
    </div>
  );
}
