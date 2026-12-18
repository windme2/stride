"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getProduct, reviewStats } from "@/lib/catalog";
import { heroSlides } from "@/lib/content";
import { ArrowRight, ArrowUpRight, Star } from "../ui/icons";
import Link from "next/link";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { RollingPrice } from "../ui/rolling-price";

const ease = [0.22, 1, 0.36, 1] as const;
const SLIDE_MS = 6000;

const slides = heroSlides.map((s) => ({ ...s, product: getProduct(s.productSlug)! }));

const desktopQuery = "(min-width: 1024px)";
const subscribeDesktop = (cb: () => void) => {
  const mq = window.matchMedia(desktopQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** True from the `lg` breakpoint up (false during SSR → mobile-first). */
function useIsDesktop() {
  return useSyncExternalStore(subscribeDesktop, () => window.matchMedia(desktopQuery).matches, () => false);
}

/** Circumference of the badge text circle (r = 37) — text is stretched to fit it exactly. */
const BADGE_PATH_LENGTH = 2 * Math.PI * 37;

export function Hero() {
  const { money } = useCurrency();
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const slide = slides[index];
  const paused = hovered || !!reduceMotion;
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, paused]);

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + slides.length) % slides.length);

  return (
    <section
      ref={ref}
      aria-roledescription="carousel"
      aria-label={t.home.carousel}
      className="relative overflow-hidden pt-6 pb-16 md:pt-10"
    >
      {/* Below lg the image is a full background behind the copy (same grid cell);
          from lg up they sit side by side. One set of images serves both. */}
      <motion.div
        className="container-x grid items-center gap-10 max-lg:grid-cols-[minmax(0,1fr)] max-lg:items-stretch lg:grid-cols-12 lg:gap-6"
        onPanEnd={(e, info) => {
          if ((e as PointerEvent).pointerType === "mouse") return;
          if (Math.abs(info.offset.x) > 50 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) go(info.offset.x < 0 ? 1 : -1);
        }}
        style={{ touchAction: "pan-y" }}
      >
        {/* Copy */}
        <motion.div
          style={{ y: isDesktop ? textY : 0 }}
          className="relative z-10 lg:col-span-5 max-lg:flex max-lg:min-h-[min(74svh,640px)] max-lg:flex-col max-lg:justify-end max-lg:p-6 max-lg:pt-24 max-lg:text-bone max-lg:[--outline:var(--color-bone)] max-lg:[grid-area:1/1] sm:max-lg:p-10"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow flex items-center gap-3 max-lg:text-bone/75"
          >
            <span className="h-px w-8 bg-stone max-lg:bg-bone/60" /> {t.home.heroEyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="font-display mt-6 text-[clamp(3.2rem,9vw,8.5rem)] leading-none uppercase max-lg:mt-4"
          >
            <span className="block">{t.home.heroTitle[0]}</span>
            <span className="block">{t.home.heroTitle[1]}</span>
            <span className="text-outline block">{t.home.heroTitle[2]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
            className="mt-7 max-w-sm text-base leading-relaxed text-ink/65 max-lg:mt-5 max-lg:text-[15px] max-lg:text-bone/80 max-sm:hidden"
          >
            {t.home.heroBody}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-3 max-lg:mt-7"
          >
            <Link
              href="/shop"
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-4 pr-4 pl-7 text-sm font-semibold text-bone transition-colors hover:bg-ember max-lg:bg-bone max-lg:text-ink max-lg:hover:bg-ember max-lg:hover:text-bone"
            >
              {t.home.shopCollection}
              <span className="grid size-8 place-items-center rounded-full bg-bone text-ink transition-transform duration-300 group-hover:rotate-45 max-lg:bg-ink max-lg:text-bone">
                <ArrowUpRight width={16} height={16} />
              </span>
            </Link>
            <Link
              href="/#drops"
              className="rounded-full border border-ink/15 px-7 py-4 text-sm font-semibold transition-colors hover:border-ink max-lg:border-bone/40 max-lg:backdrop-blur-sm max-lg:hover:border-bone"
            >
              {t.home.upcomingDrops}
            </Link>
          </motion.div>

          {/* Mobile/tablet: current slide's product + slide dots (desktop has the card & thumbnails). */}
          <div className="mt-8 flex items-center justify-between gap-3 lg:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease }}
                className="min-w-0"
              >
                <Link
                  href={`/products/${slide.product.slug}`}
                  className="group flex min-w-0 items-center gap-3 rounded-full bg-bone/12 py-2 pr-4 pl-2 backdrop-blur-md transition-colors hover:bg-bone/20"
                >
                  <span className="relative size-9 shrink-0 overflow-hidden rounded-full border border-bone/30">
                    <Image src={slide.product.image} alt="" fill sizes="36px" className="object-cover" />
                  </span>
                  <span className="min-w-0 text-xs">
                    <span className="block truncate font-semibold">{slide.product.name}</span>
                    <span className="flex items-center gap-1.5 text-bone/70">
                      <RollingPrice text={money(slide.product.price)} />
                      <ArrowRight width={12} height={12} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </motion.div>
            </AnimatePresence>
            {/* Phones only — from sm up the thumbnails do this job. */}
            <div className="flex shrink-0 gap-1 sm:hidden">
              {slides.map((sl, i) => (
                <button
                  key={sl.id}
                  onClick={() => setIndex(i)}
                  aria-label={t.home.show(sl.product.name)}
                  aria-current={i === index}
                  className="grid size-7 place-items-center"
                >
                  <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-5 bg-bone" : "w-1.5 bg-bone/45"}`} />
                </button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-12 flex items-center gap-4 max-lg:hidden"
          >
            <div className="flex -space-x-3">
              {["p-rally-blush", "p-radial-flame", "p-kinetic-teal", "p-classic-white"].map((src) => (
                <div
                  key={src}
                  className="relative size-11 overflow-hidden rounded-full border-2 border-bone"
                >
                  <Image src={`/images/${src}.webp`} alt="" fill sizes="44px" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 font-bold">
                {reviewStats.average} <Star width={14} height={14} className="text-ember" />
                <span className="font-normal text-ink/50">
                  · {t.home.verifiedReviews(reviewStats.count.toLocaleString("en-US"))}
                </span>
              </div>
              <p className="text-ink/50">{t.home.trusted}</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.15 }}
          className="relative lg:col-span-7 max-lg:[grid-area:1/1]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-ink max-lg:h-full lg:h-[min(78vh,760px)] lg:bg-sand">
            <motion.div style={{ y: imageY }} className="absolute inset-[-6%_0]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease }}
                  className="absolute inset-0"
                >
                  <Image
                    src={slide.image}
                    alt={slide.product.name}
                    fill
                    loading={index === 0 ? "eager" : undefined}
                    fetchPriority={index === 0 ? "high" : undefined}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            {/* Desktop: light shade for the card. Mobile/tablet: deeper scrim so the copy stays legible on any photo. */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 max-lg:bg-[linear-gradient(to_top,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.6)_40%,rgba(0,0,0,0.2)_72%,rgba(0,0,0,0.35)_100%)]" />

            <div className="absolute top-6 left-6 font-display text-bone" aria-live="polite">
              <span className="sr-only">{t.home.slide} </span>
              <span className="text-4xl">{String(index + 1).padStart(2, "0")}</span>
              <span className="ml-1 text-lg text-bone/60">
                <span className="sr-only"> {t.home.of} </span>/ {String(slides.length).padStart(2, "0")}
              </span>
            </div>

            <div className="absolute top-6 right-6 hidden flex-col gap-3 sm:flex">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setIndex(i)}
                  aria-label={t.home.show(s.product.name)}
                  aria-current={i === index}
                  className={`relative size-16 overflow-hidden rounded-2xl border-2 transition-all duration-300 md:size-20 ${
                    i === index ? "border-bone" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  {/* Eager like the slide itself: Next.js tracks images by URL, and these share the slide's. */}
                  <Image src={s.image} alt="" fill loading="eager" sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>

            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 max-lg:hidden sm:inset-x-6 sm:bottom-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <Link
                    href={`/products/${slide.product.slug}`}
                    className="group pointer-events-auto block rounded-2xl bg-bone/85 p-4 pr-6 backdrop-blur-md transition-colors hover:bg-bone sm:p-5 sm:pr-8"
                  >
                    <p className="eyebrow">{slide.eyebrow}</p>
                    <p className="mt-1 text-lg font-bold">{slide.product.name}</p>
                    <p className="mt-0.5 flex items-center gap-2 text-sm text-ink/60">
                      <RollingPrice text={money(slide.product.price)} />
                      <span className="inline-flex items-center gap-1 font-semibold text-ink transition-colors group-hover:text-ember">
                        {t.home.shopNow} <ArrowRight width={14} height={14} />
                      </span>
                    </p>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute inset-x-0 bottom-0 h-1 bg-bone/20">
              <motion.div
                key={`${slide.id}-${paused}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0 : 1 }}
                transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                className="h-full origin-left bg-ember"
              />
            </div>
          </div>

          {/* rotating badge */}
          <div
            aria-hidden
            className="absolute top-[42%] -left-16 hidden size-32 place-items-center rounded-full border-4 border-bone bg-ink text-bone xl:grid"
          >
            <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0">
              <defs>
                <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-current text-[9px] font-semibold uppercase">
                <textPath
                  href="#badge-circle"
                  textLength={BADGE_PATH_LENGTH - 2}
                  lengthAdjust="spacing"
                >
                  {t.home.badge}
                </textPath>
              </text>
            </svg>
            <ArrowUpRight width={26} height={26} />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
