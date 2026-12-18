/** Mostly-static home sections — Server Components with client reveal wrappers. */
import Image from "next/image";
import { reviewStats } from "@/lib/catalog";
import { articles, testimonials, type Article } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Stars } from "../ui/bits";
import { ArrowRight, ArrowUpRight, Bolt, Globe, Return, Shield } from "../ui/icons";
import Link from "next/link";
import { Reveal, SectionHeader, SplitHeading } from "../ui/reveal";
import { copy as t } from "@/lib/copy";

export const featureIcons = [Shield, Bolt, Return, Globe];

export async function Culture() {
  return (
    <section className="container-x py-24 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal y={12}>
            <p className="eyebrow">{t.home.cultureEyebrow}</p>
          </Reveal>
          <SplitHeading
            lines={[
              t.home.cultureTitle[0],
              t.home.cultureTitle[1],
              <span key="p" className="text-ember">
                {t.home.cultureTitle[2]}
              </span>,
            ]}
            className="font-display mt-4 text-[clamp(3rem,7vw,6.5rem)] leading-[0.88] uppercase"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md leading-relaxed text-ink/65">{t.home.cultureBody}</p>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {t.home.features.map((f, i) => {
              const Icon = featureIcons[i];
              return (
                <Reveal key={f.title} delay={0.08 * i} className="bg-bone p-6">
                  <Icon className="text-ember" />
                  <p className="mt-4 font-semibold">{f.title}</p>
                  <p className="mt-1 text-sm text-ink/55">{f.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <Link href="/about" className="group relative block h-full min-h-[480px] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/culture-steps.webp"
              alt={t.home.cultureImageAlt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover grayscale transition-all duration-[1.2s] group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-black/25" />
            <span className="absolute top-1/2 left-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bone/90 text-ink backdrop-blur transition-transform duration-500 group-hover:scale-110 group-hover:rotate-45">
              <ArrowUpRight width={28} height={28} />
            </span>
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-bone">
              <p className="font-display text-3xl uppercase md:text-4xl">
                {t.home.chapter[0]} <span className="text-bone/70">{t.home.chapter[1]}</span>
              </p>
              <p className="shrink-0 text-sm text-bone/70">{t.home.ourStory}</p>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export async function Testimonials() {
  const count = reviewStats.count.toLocaleString("en-US");
  return (
    <section className="bg-sand/60 py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader eyebrow={t.home.testimonialsEyebrow} title={t.home.testimonialsTitle} />
          <Reveal className="flex items-center gap-4">
            <Stars rating={reviewStats.average} size={18} />
            <p className="text-sm">
              <span className="font-bold">{reviewStats.average} / 5</span>{" "}
              <span className="text-ink/55">{t.home.reviewsSummary(count)}</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {testimonials.map((r, i) => (
            <Reveal key={r.name} delay={0.1 * i}>
              <figure className="flex h-full flex-col rounded-3xl bg-bone p-8 transition-transform duration-300 hover:-translate-y-1.5">
                <span aria-hidden className="font-display text-6xl leading-none text-ember">
                  “
                </span>
                <blockquote className="mt-2 flex-1 text-lg leading-relaxed">{r.quote}</blockquote>
                <figcaption className="mt-8 flex items-center justify-between border-t border-ink/10 pt-5 text-sm">
                  <span className="font-semibold">{r.name}</span>
                  <span className="text-ink/50">{r.city}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArticleCard({
  article: a,
  minRead,
  delay = 0,
  eager = false,
}: {
  article: Article;
  minRead: string;
  delay?: number;
  /** Load the image straight away: for cards above the fold. */
  eager?: boolean;
}) {
  return (
    <Reveal delay={delay}>
      <Link href={`/journal/${a.slug}`} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
          <Image
            src={a.image}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            loading={eager ? "eager" : undefined}
            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 rounded-full bg-bone px-3 py-1 text-xs font-semibold">{a.tag}</span>
        </div>
        <p className="mt-5 text-xs tracking-widest text-ink/50 uppercase">
          <time dateTime={a.date}>{formatDate(a.date)}</time> · {minRead}
        </p>
        <h3 className="mt-2 text-xl leading-snug font-bold transition-colors group-hover:text-ember">{a.title}</h3>
      </Link>
    </Reveal>
  );
}

export async function Journal() {
  return (
    <section id="journal" className="container-x py-24 md:py-36">
      <SectionHeader
        eyebrow={t.home.journalEyebrow}
        title={t.home.journalTitle}
        action={
          <Link href="/journal" className="group inline-flex items-center gap-2 text-sm font-semibold">
            {t.home.allArticles}
            <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {articles.map((a, i) => (
          <ArticleCard key={a.slug} article={a} minRead={t.common.minRead(a.readMinutes)} delay={0.1 * i} />
        ))}
      </div>
    </section>
  );
}
