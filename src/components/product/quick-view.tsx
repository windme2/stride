"use client";

import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/lib/catalog";
import { copy as t } from "@/lib/copy";
import { closeQuickView, useUI } from "@/lib/ui-store";
import { Price, Stars } from "../ui/bits";
import { ArrowRight } from "../ui/icons";
import { Modal } from "../ui/modal";
import { ProductPurchase } from "./product-purchase";

/** Global quick-view modal — opened from product cards and the bag's suggestions. */
export function QuickView() {
  const slug = useUI((s) => s.quickView);
  const p = slug ? getProduct(slug) : undefined;

  return (
    <Modal open={!!p} onClose={closeQuickView} label={p ? `${t.quickView.title}: ${p.name}` : t.quickView.title}>
      {p && (
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square bg-sand md:aspect-auto md:min-h-[560px]">
            <Image src={p.image} alt={p.name} fill sizes="(min-width: 768px) 512px, 100vw" className="object-cover" />
          </div>
          <div className="p-6 md:p-10">
            <p className="eyebrow">
              {p.brand} · {t.categories[p.category]}
            </p>
            <h2 className="font-display mt-2 pr-10 text-4xl leading-[0.95] uppercase">{p.name}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
              <Price price={p.price} compareAt={p.compareAt} className="text-xl font-bold" />
              {p.reviewCount > 0 && (
                <span className="flex items-center gap-1.5 text-sm text-ink/55">
                  <Stars rating={p.rating} /> {p.rating} ({p.reviewCount})
                </span>
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{p.description}</p>
            <ProductPurchase key={p.slug} product={p} compact onAdded={closeQuickView} />
            <Link
              href={`/products/${p.slug}`}
              onClick={closeQuickView}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold"
            >
              {t.quickView.fullDetails}
              <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
}
