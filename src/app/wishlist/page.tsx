import type { Metadata } from "next";
import { WishlistView } from "@/components/account/wishlist-view";
import { PageHeader } from "@/components/ui/bits";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.wishlist.title, robots: { index: false } };

export default async function WishlistPage() {
  return (
    <>
      <PageHeader eyebrow={t.wishlist.eyebrow} title={t.wishlist.title} />
      <div className="container-x pb-24">
        <WishlistView />
      </div>
    </>
  );
}
