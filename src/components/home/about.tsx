"use client";

import Image from "next/image";
import { animate, motion, useInView, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { storeStats } from "@/lib/content";
import { ArrowRight } from "../ui/icons";
import Link from "next/link";
import { Reveal, SplitHeading } from "../ui/reveal";
import { copy as t } from "@/lib/copy";

export function Ticker() {
  const words = ["Lifestyle", "Running", "Basketball", "Court", "Limited", "Trail"];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden py-4">
      <div className="-rotate-1 border-y border-ink bg-ink py-5 text-bone [--outline:var(--color-bone)]">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0" aria-hidden={k === 1 ? true : undefined}>
              {row.map((w, i) => (
                <span
                  key={i}
                  className={`font-display flex items-center gap-8 pr-8 text-4xl uppercase md:text-5xl ${
                    i % 2 ? "text-outline" : ""
                  }`}
                >
                  {w}
                  <span className="text-2xl text-ember" aria-hidden>
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      <span aria-hidden>
        {value.toLocaleString("en-US")}
        {suffix}
      </span>
      <span className="sr-only">
        {to.toLocaleString("en-US")}
        {suffix}
      </span>
    </span>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="story" className="container-x py-24 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div ref={ref} className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:col-span-5">
          <motion.div style={{ y }} className="absolute inset-[-12%_0]">
            <Image
              src="/images/about-pair.webp"
              alt={t.home.aboutImageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute bottom-5 left-5 rounded-full bg-bone/90 px-4 py-2 text-xs font-semibold tracking-widest uppercase backdrop-blur">
            {t.home.aboutBadge}
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <Reveal y={12}>
            <p className="eyebrow">{t.home.aboutEyebrow}</p>
          </Reveal>
          <SplitHeading
            lines={t.home.aboutTitle}
            className="font-display mt-4 text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.9] uppercase"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/65">
              {t.home.aboutBody}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10">
            {storeStats.map((s, i) => (
              <Reveal key={s.suffix} delay={0.1 * i} className="px-2 py-8 first:pl-0 sm:px-6">
                <p className="font-display text-4xl md:text-6xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs text-ink/55 sm:text-sm">{s.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <Link href="/about" className="group mt-10 inline-flex items-center gap-3 text-sm font-semibold">
              <span className="border-b border-ink pb-1">{t.home.readStory}</span>
              <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
