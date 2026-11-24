"use client";

import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { currencies } from "@/lib/money";
import { shippingRates } from "@/lib/pricing";
import { Marquee } from "../ui/marquee";
import { RollingPrice } from "../ui/rolling-price";

/**
 * The free-shipping amount follows the selected currency. Its slot is as wide
 * as the longest amount in any currency, so the strip's width never changes
 * and the CSS marquee never jumps when the shopper switches.
 */
export function AnnouncementBar() {
  const { currency, format } = useCurrency();
  const amount = (
    <span className="inline-grid">
      {currencies.map((c) => (
        <span key={c} aria-hidden className="invisible [grid-area:1/1]">
          {format(shippingRates[c].freeOver, c)}
        </span>
      ))}
      <RollingPrice text={format(shippingRates[currency].freeOver)} className="[grid-area:1/1]" />
    </span>
  );
  const notices = [
    <>
      {t.announcements.freeShippingOver} {amount}
    </>,
    ...t.announcements.rest,
  ];
  const row = [...notices, ...notices];
  return (
    <Marquee className="bg-ink py-2 text-[11px] font-semibold tracking-[0.18em] text-bone/80 uppercase" duration={45}>
      {row.map((n, i) => (
        <span key={i} className="flex items-center gap-10 pr-10 whitespace-nowrap">
          <span className="inline-flex items-center gap-[0.35em]">{n}</span>
          <span className="text-ember" aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </Marquee>
  );
}
