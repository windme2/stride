"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { actions } from "@/lib/store";
import { toast } from "@/lib/ui-store";
import { copy as t } from "@/lib/copy";

export function FooterWordmark() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  return (
    <motion.p
      ref={ref}
      style={{ y }}
      aria-hidden
      className="font-display -mb-[0.18em] text-center text-[27vw] leading-[0.8] text-bone/[0.07] select-none"
    >
      STRIDE
    </motion.p>
  );
}

/** Clears the bag, wishlist, orders and account — useful between client demos. */
export function ResetDemoButton() {
  return (
    <button
      onClick={() => {
        if (window.confirm(t.footer.resetConfirm)) {
          actions.resetDemo();
          toast(t.footer.resetDone);
        }
      }}
      className="tracking-[0.2em] uppercase transition-colors hover:text-ember"
    >
      {t.footer.reset}
    </button>
  );
}
