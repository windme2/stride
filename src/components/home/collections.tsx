import Image from "next/image";
import { categorySlug, countInCategory } from "@/lib/catalog";
import { collections } from "@/lib/content";
import { ArrowRight, ArrowUpRight } from "../ui/icons";
import Link from "next/link";
import { Reveal, SectionHeader } from "../ui/reveal";
import { copy as t } from "@/lib/copy";

/** 4-column bento: one 2×2 hero tile, four singles, two wide tiles → 3 full rows. */
const spans = ["md:col-span-2 md:row-span-2", "", "", "", "", "md:col-span-2", "md:col-span-2"];

export async function Collections() {
  return (
    <section id="collections" className="container-x pb-24 md:pb-36">
      <SectionHeader
        eyebrow={t.home.collectionsEyebrow}
        title={t.home.collectionsTitle}
        action={
          <Link href="/shop" className="group inline-flex items-center gap-2 text-sm font-semibold">
            {t.common.viewAll}
            <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />

      <div className="mt-12 grid auto-rows-[240px] gap-4 sm:grid-cols-2 md:auto-rows-[260px] md:grid-cols-4">
        {collections.map((c, i) => (
          <Reveal key={c.category} delay={0.06 * i} className={spans[i]}>
            <Link
              href={`/shop?category=${categorySlug(c.category)}`}
              className="group relative block h-full overflow-hidden rounded-[1.75rem] bg-sand"
            >
              <Image
                src={c.image}
                alt=""
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute top-5 right-5 rounded-full bg-ink/45 px-3 py-1 text-xs font-semibold text-bone backdrop-blur-md">
                {t.common.styles(countInCategory(c.category))}
              </div>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-bone">
                <div className="min-w-0">
                  <p className="text-xs text-bone/70">{c.subtitle}</p>
                  <h3 className={`font-display mt-1 uppercase ${i === 0 ? "text-5xl md:text-6xl" : "text-3xl md:max-lg:text-2xl"}`}>
                    {t.categories[c.category]}
                  </h3>
                </div>
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full bg-bone text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-ember group-hover:text-bone ${
                    // The four single tiles are too narrow for title + arrow on tablets.
                    i >= 1 && i <= 4 ? "md:max-lg:hidden" : ""
                  }`}
                >
                  <ArrowUpRight width={18} height={18} />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
