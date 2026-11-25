"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { getProduct } from "@/lib/catalog";
import { Countdown, NotifyForm } from "../product/drop";
import Link from "next/link";
import { Reveal, SplitHeading } from "../ui/reveal";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { RollingPrice } from "../ui/rolling-price";

const drop = getProduct("ghost-grey-024")!;

export function Drop() {
  const { money } = useCurrency();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1]);

  return (
    <section id="drops" ref={ref} className="container-x scroll-mt-24 py-12">
      <div className="relative overflow-hidden rounded-[2rem] bg-coal text-bone [--outline:var(--color-bone)]">
        <motion.div style={{ y, scale }} className="absolute inset-[-15%_0]">
          <Image
            src={drop.image}
            alt={t.drop.imageAlt}
            fill
            sizes="100vw"
            className="object-cover object-[70%_50%] opacity-80"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/0" />

        <div className="relative grid min-h-[620px] content-center gap-10 p-8 md:p-16 lg:grid-cols-2">
          <div>
            <Reveal y={12}>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-ember opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-ember" />
                </span>
                <span className="text-ember">{t.drop.eyebrow}</span> · Drop 024
              </p>
            </Reveal>
            <SplitHeading
              lines={[...t.drop.heading, <span key="o" className="text-outline">Ghost Grey</span>]}
              className="font-display mt-5 text-[clamp(3rem,7vw,6.5rem)] leading-[0.88] uppercase"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-sm text-bone/70">{drop.description}</p>
            </Reveal>

            <Reveal delay={0.3} className="mt-10">
              <Countdown />
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <NotifyForm slug={drop.slug} />
                <p className="font-display text-3xl"><RollingPrice text={money(drop.price)} /></p>
              </div>
              <Link
                href={`/products/${drop.slug}`}
                className="mt-6 inline-block text-sm text-bone/70 underline-offset-4 hover:text-bone hover:underline"
              >
                {t.drop.viewDetails}
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
