import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/product/product-card";
import { ProductPurchase } from "@/components/product/product-purchase";
import { RecentlyViewed, TrackView } from "@/components/product/recently-viewed";
import { ReviewsSection } from "@/components/product/reviews";
import { Breadcrumbs, Price, Stars } from "@/components/ui/bits";
import { ChevronDown } from "@/components/ui/icons";
import { ShippingText } from "@/components/ui/money-text";
import { categorySlug, getProduct, isOnSale, products, relatedProducts } from "@/lib/catalog";
import { reviewPool } from "@/lib/content";
import { site } from "@/lib/site";
import { copy as t } from "@/lib/copy";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: p.name, description: p.description },
  };
}

/** Deterministic pick of reviews so each product shows a stable set. */
function reviewsFor(slug: string) {
  const seed = [...slug].reduce((n, c) => n + c.charCodeAt(0), 0);
  return [0, 1, 2].map((i) => reviewPool[(seed + i * 2) % reviewPool.length]);
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  // The params read lives inside <Suspense> so the route's App Shell stays URL-independent.
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const related = relatedProducts(p);
  const reviews = p.reviewCount > 0 ? reviewsFor(p.slug) : [];
  const tag = p.upcoming ? t.tags.Soon : isOnSale(p) ? t.tags.Sale : p.tag ? t.tags[p.tag] : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: new URL(p.image, site.url).toString(),
    description: p.description,
    brand: { "@type": "Brand", name: p.brand },
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: "THB",
      availability: p.upcoming ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
      url: new URL(`/products/${p.slug}`, site.url).toString(),
    },
    ...(p.reviewCount > 0 && {
      aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviewCount },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="container-x pt-6 pb-24 md:pt-10">
        <Breadcrumbs
          items={[
            { label: t.common.home, href: "/" },
            { label: t.common.shop, href: "/shop" },
            { label: t.categories[p.category], href: `/shop?category=${categorySlug(p.category)}` },
            { label: p.name },
          ]}
        />

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {/* Sticky on a wrapper: a fill image needs its own parent to stay position: relative. */}
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-sand">
                <Image src={p.image} alt={p.name} fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                {tag && (
                  <span className="absolute top-5 left-5 rounded-full bg-bone px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
                    {tag}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow">
              {p.brand} · {t.categories[p.category]}
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,4rem)] leading-[0.92] uppercase">{p.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Price price={p.price} compareAt={p.compareAt} className="text-2xl font-bold" />
              {p.reviewCount > 0 && (
                <a href="#reviews" className="flex items-center gap-2 text-sm text-ink/60 hover:text-ink">
                  <Stars rating={p.rating} /> {p.rating} ({p.reviewCount})
                </a>
              )}
            </div>
            <p className="mt-6 leading-relaxed text-ink/70">{p.description}</p>

            <ProductPurchase product={p} />

            <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              <Disclosure title={t.product.details} open>
                <ul className="list-disc space-y-1.5 pl-5">
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Disclosure>
              <Disclosure title={t.product.shippingReturns}>
                <p>
                  <ShippingText text={t.product.shippingReturnsBody} />
                </p>
              </Disclosure>
              <Disclosure title={t.product.authenticity}>
                <p>{t.product.authenticityBody}</p>
              </Disclosure>
            </div>
          </div>
        </div>

        {!p.upcoming && (
          <ReviewsSection slug={p.slug} rating={p.rating} reviewCount={p.reviewCount} seed={reviews} />
        )}

        {related.length > 0 && (
          <section className="mt-24">
            <h2 className="font-display text-4xl uppercase md:text-5xl">{t.product.alsoLike}</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
              {related.map((r) => (
                <ProductCard key={r.slug} product={r} animated={false} sizes="(min-width: 768px) 25vw, 50vw" />
              ))}
            </div>
          </section>
        )}
      </div>
      <RecentlyViewed exclude={p.slug} className="pb-24" />
      <TrackView slug={p.slug} />
    </>
  );
}

function Disclosure({ title, open = false, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown width={18} height={18} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-ink/70">{children}</div>
    </details>
  );
}

function ProductSkeleton() {
  return (
    <div className="container-x pt-6 pb-24 md:pt-10" aria-busy="true">
      <div className="h-4 w-48 rounded-full bg-sand" />
      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="aspect-square animate-pulse rounded-[2rem] bg-sand lg:col-span-7" />
        <div className="space-y-5 lg:col-span-5">
          <div className="h-3 w-32 rounded-full bg-sand" />
          <div className="h-14 w-3/4 rounded-2xl bg-sand" />
          <div className="h-7 w-28 rounded-full bg-sand" />
          <div className="h-24 rounded-2xl bg-sand" />
          <div className="h-14 rounded-full bg-sand" />
        </div>
      </div>
    </div>
  );
}
