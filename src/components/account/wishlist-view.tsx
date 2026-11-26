"use client";

import { getProduct, type Product } from "@/lib/catalog";
import { useHydrated, useWishlist } from "@/lib/store";
import { ProductCard } from "../product/product-card";
import { EmptyState, Skeleton } from "../ui/bits";
import { copy as t } from "@/lib/copy";

export function WishlistView() {
  const hydrated = useHydrated();
  const slugs = useWishlist();
  const items = slugs.map(getProduct).filter((p): p is Product => Boolean(p));

  if (!hydrated) return <Skeleton />;

  if (items.length === 0) {
    return (
      <EmptyState title={t.wishlist.empty} body={t.wishlist.emptyBody} action={{ label: t.wishlist.explore, href: "/shop" }} />
    );
  }

  return (
    <>
      <p className="mb-6 text-sm text-ink/55">
        {t.wishlist.count(items.length)}
      </p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} animated={false} sizes="(min-width: 1024px) 25vw, 50vw" />
        ))}
      </div>
    </>
  );
}
