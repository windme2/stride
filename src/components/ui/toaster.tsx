"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { dismissToast, useUI } from "@/lib/ui-store";
import { Check, Close } from "./icons";
import Link from "next/link";
import { copy } from "@/lib/copy";

export function Toaster() {
  const toasts = useUI((s) => s.toasts);
  // Sit above the compare tray when it's showing.
  const pathname = usePathname();
  const comparing = useStore((s) => s.compare.length > 0);
  const trayUp = comparing && pathname !== "/compare";
  // On phones, product pages show a sticky buy bar at the bottom.
  const onProduct = pathname.startsWith("/products/");
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 z-[70] ${trayUp ? "bottom-24" : onProduct ? "bottom-4 max-md:bottom-24" : "bottom-4"} flex flex-col items-center gap-2 px-4 transition-[bottom] duration-300`}
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-ink py-3 pr-2 pl-4 text-sm text-bone shadow-xl"
            role="status"
          >
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ember">
              <Check width={14} height={14} />
            </span>
            <p className="flex-1">{t.message}</p>
            {t.action && (
              <Link
                href={t.action.href}
                onClick={() => dismissToast(t.id)}
                className="shrink-0 rounded-full px-3 py-1.5 font-semibold underline-offset-4 hover:underline"
              >
                {t.action.label}
              </Link>
            )}
            <button
              onClick={() => dismissToast(t.id)}
              aria-label={copy.common.dismiss}
              className="grid size-8 shrink-0 place-items-center rounded-full text-bone/60 hover:text-bone"
            >
              <Close width={16} height={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
