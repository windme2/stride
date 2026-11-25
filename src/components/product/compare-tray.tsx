"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { getProduct, type Product } from "@/lib/catalog";
import { copy as t } from "@/lib/copy";
import { actions, MAX_COMPARE, useStore } from "@/lib/store";
import { Close, Compare } from "../ui/icons";

/** Floating bar showing the styles picked for comparison. */
export function CompareTray() {
  const pathname = usePathname();
  const slugs = useStore((s) => s.compare);
  const items = slugs.map(getProduct).filter((p): p is Product => Boolean(p));
  const show = items.length > 0 && pathname !== "/compare" && !pathname.startsWith("/checkout");
  const onProduct = pathname.startsWith("/products/");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 ${onProduct ? "max-md:hidden" : ""}`}
        >
          <div className="flex items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-3 text-bone shadow-2xl">
            <div className="flex gap-1.5">
              {Array.from({ length: MAX_COMPARE }).map((_, i) => {
                const p = items[i];
                return p ? (
                  <button
                    key={p.slug}
                    onClick={() => actions.toggleCompare(p.slug)}
                    aria-label={t.compare.remove(p.name)}
                    className="group relative size-10 overflow-hidden rounded-full bg-sand"
                  >
                    <Image src={p.image} alt="" fill sizes="40px" className="object-cover" />
                    <span className="absolute inset-0 grid place-items-center bg-ink/60 opacity-0 transition-opacity group-hover:opacity-100">
                      <Close width={14} height={14} />
                    </span>
                  </button>
                ) : (
                  <span key={i} className="size-10 rounded-full border border-dashed border-bone/25" />
                );
              })}
            </div>
            <span className="hidden text-xs text-bone/60 sm:inline">{t.compare.tray(items.length)}</span>
            <button onClick={() => actions.clearCompare()} className="px-2 text-xs font-semibold text-bone/60 hover:text-bone">
              {t.compare.clear}
            </button>
            <Link
              href="/compare"
              aria-disabled={items.length < 2}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-colors ${
                items.length < 2 ? "pointer-events-none bg-bone/15 text-bone/40" : "bg-ember text-bone hover:bg-bone hover:text-ink"
              }`}
            >
              <Compare width={14} height={14} /> {t.compare.go}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
