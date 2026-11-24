"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades + lifts its children into view once, when scrolled to. */
export function Reveal({
  delay = 0,
  y = 32,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease, delay }}
      {...props}
    />
  );
}

/** Big display heading where each line slides up from a mask. */
export function SplitHeading({
  lines,
  className = "",
  as: Tag = "h2",
  delay = 0,
  animateOnMount = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  as?: "h1" | "h2";
  delay?: number;
  animateOnMount?: boolean;
}) {
  const MotionTag = Tag === "h1" ? motion.h1 : motion.h2;
  // Observe the (unclipped) heading itself; the masked line spans inherit the
  // variant, since an element fully clipped by overflow:hidden never "intersects".
  const trigger = animateOnMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "-60px" } };

  return (
    <MotionTag className={className} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: React.ReactNode[];
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <Reveal y={12}>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <SplitHeading
          lines={title}
          className="font-display mt-3 text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.92] uppercase"
        />
      </div>
      {action ? <Reveal delay={0.2}>{action}</Reveal> : null}
    </div>
  );
}
