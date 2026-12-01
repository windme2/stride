import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleCard } from "@/components/home/editorial";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/ui/bits";
import Link from "next/link";
import { categorySlug, purchasable } from "@/lib/catalog";
import { articles, getArticle } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { copy as t } from "@/lib/copy";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { type: "article", title: a.title, description: a.excerpt, images: [a.image] },
  };
}

export default function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  // The params read lives inside <Suspense> so the route's App Shell stays URL-independent.
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <Article params={params} />
    </Suspense>
  );
}

function ArticleSkeleton() {
  return (
    <div className="pb-24" aria-busy="true">
      <div className="container-x max-w-4xl space-y-5 pt-8 md:pt-14">
        <div className="h-4 w-40 rounded-full bg-sand" />
        <div className="h-3 w-56 rounded-full bg-sand" />
        <div className="h-16 w-4/5 rounded-2xl bg-sand" />
        <div className="h-6 w-2/3 rounded-full bg-sand" />
      </div>
      <div className="container-x mt-12">
        <div className="aspect-[16/9] animate-pulse rounded-[2rem] bg-sand" />
      </div>
    </div>
  );
}

async function Article({ params }: Pick<PageProps<"/journal/[slug]">, "params">) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  const products = purchasable.filter((p) => p.category === a.relatedCategory).slice(0, 4);
  const more = articles.filter((x) => x.slug !== a.slug);
  const category = t.categories[a.relatedCategory];

  return (
    <article className="pb-24">
      <header className="container-x max-w-4xl pt-8 md:pt-14">
        <Breadcrumbs items={[{ label: t.common.home, href: "/" }, { label: t.nav.journal, href: "/journal" }, { label: a.tag }]} />
        <p className="eyebrow mt-8">
          {a.tag} · <time dateTime={a.date}>{formatDate(a.date)}</time> · {t.common.minRead(a.readMinutes)}
        </p>
        <h1 className="font-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] uppercase">{a.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-ink/65">{a.excerpt}</p>
      </header>

      <div className="container-x mt-12">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-sand">
          <Image src={a.image} alt="" fill preload sizes="(min-width: 1440px) 1340px, 100vw" className="object-cover" />
        </div>
      </div>

      <div className="container-x mt-14 max-w-3xl space-y-6 text-lg leading-relaxed text-ink/80">
        {a.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {products.length > 0 && (
        <section className="container-x mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl uppercase md:text-5xl">{t.journal.shopStory}</h2>
            <Link href={`/shop?category=${categorySlug(a.relatedCategory)}`} className="text-sm font-semibold underline underline-offset-4">
              {t.journal.allIn(category)}
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} animated={false} sizes="(min-width: 768px) 25vw, 50vw" />
            ))}
          </div>
        </section>
      )}

      <section className="container-x mt-24">
        <h2 className="font-display text-4xl uppercase md:text-5xl">{t.journal.keepReading}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {more.map((m) => (
            <ArticleCard key={m.slug} article={m} minRead={t.common.minRead(m.readMinutes)} />
          ))}
        </div>
      </section>
    </article>
  );
}
