import type { Metadata } from "next";
import Image from "next/image";
import { Counter } from "@/components/home/about";
import { featureIcons } from "@/components/home/editorial";
import { PageHeader } from "@/components/ui/bits";
import Link from "next/link";
import { buttonClass } from "@/components/ui/styles";
import { storeStats } from "@/lib/content";
import { site } from "@/lib/site";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.about.metaTitle, description: t.about.metaDescription };

const timeline = [
  { year: "2019", text: "Stride opens as a 20 m² shop in Bangna with 40 pairs on the wall." },
  { year: "2021", text: "Our in-house authentication team launches — every pair inspected by hand." },
  { year: "2023", text: "Online store goes live, shipping across Thailand and Southeast Asia." },
  { year: "2026", text: "Weekly Friday drops, 60+ shipping countries and 120K pairs delivered." },
] as const;

export default async function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={t.about.eyebrow} title={t.about.title}>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/65">{t.about.intro}</p>
      </PageHeader>

      <div className="container-x">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] bg-sand">
          <Image src="/images/culture-steps.jpg" alt={t.home.cultureImageAlt} fill preload sizes="100vw" className="object-cover" />
        </div>

        <div className="mt-16 grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10">
          {storeStats.map((s) => (
            <div key={s.suffix} className="px-2 py-10 first:pl-0 sm:px-8">
              <p className="font-display text-4xl md:text-7xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs text-ink/55 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        <section className="grid gap-12 py-24 lg:grid-cols-12">
          <h2 className="font-display text-5xl leading-[0.9] uppercase lg:col-span-5">{t.about.story}</h2>
          <ol className="space-y-8 lg:col-span-7">
            {timeline.map((row) => (
              <li key={row.year} className="grid grid-cols-[5rem_1fr] gap-6 border-b border-ink/10 pb-8">
                <span className="font-display text-3xl text-ember">{row.year}</span>
                <p className="text-lg leading-relaxed text-ink/75">{row.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-px overflow-hidden rounded-[2rem] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.features.map((f, i) => {
            const Icon = featureIcons[i];
            return (
              <div key={f.title} className="bg-bone p-8">
                <Icon className="text-ember" />
                <p className="mt-4 font-semibold">{f.title}</p>
                <p className="mt-1 text-sm text-ink/55">{f.body}</p>
              </div>
            );
          })}
        </section>

        <section className="my-24 grid items-center gap-10 rounded-[2rem] bg-ink p-8 text-bone md:p-14 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl leading-[0.9] uppercase">{t.about.visit}</h2>
            <p className="mt-5 text-bone/70">{site.address}</p>
            <p className="mt-2 text-bone/70">{t.about.hours}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/shop" className={`${buttonClass.primary} bg-bone text-ink hover:bg-ember hover:text-bone`}>
              {t.about.shopOnline}
            </Link>
            <Link href="/help/contact" className={`${buttonClass.secondary} border-bone/20 hover:border-bone`}>
              {t.about.contact}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
