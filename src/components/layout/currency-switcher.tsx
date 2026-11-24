"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { copy as t } from "@/lib/copy";
import { setCurrency, useCurrency } from "@/lib/currency";
import { currencies } from "@/lib/money";

/** USD | THB toggle with a sliding pill. Prices across the page roll to the new currency. */
export function CurrencySwitcher({ className = "" }: { className?: string }) {
  const { currency } = useCurrency();
  const pillId = useId();
  return (
    <div
      role="group"
      aria-label={t.common.currency}
      className={`flex rounded-full border border-ink/10 bg-white/40 p-0.5 text-[11px] font-bold tracking-wide ${className}`}
    >
      {currencies.map((c) => {
        const active = c === currency;
        return (
          <button
            key={c}
            onClick={() => setCurrency(c)}
            aria-pressed={active}
            className={`relative rounded-full px-2.5 py-1.5 transition-colors ${
              active ? "text-bone" : "text-ink/55 hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 500, damping: 36 }}
              />
            )}
            <span className="relative">{c}</span>
          </button>
        );
      })}
    </div>
  );
}
