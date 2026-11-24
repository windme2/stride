/** Pure pricing rules shared by the bag, the drawer and checkout. */
import { roundMoney, type Currency } from "./money";

/** Regional shipping price list. */
export const shippingRates: Record<
  Currency,
  { freeOver: number; standard: number; express: number }
> = {
  THB: { freeOver: 3500, standard: 60, express: 150 },
  USD: { freeOver: 100, standard: 6, express: 15 },
};

export const deliveryIds = ["standard", "express"] as const;
export type DeliveryId = (typeof deliveryIds)[number];

type Promo = { code: string; percentOff?: number; freeShipping?: boolean };

export const promoCodes: Promo[] = [
  { code: "WELCOME10", percentOff: 0.1 },
  { code: "FREESHIP", freeShipping: true },
];

export function findPromo(code: string | null | undefined) {
  if (!code) return undefined;
  return promoCodes.find((p) => p.code === code.trim().toUpperCase());
}

/** `subtotal` must already be in `currency`. */
export function computeTotals(
  subtotal: number,
  promoCode: string | null,
  currency: Currency,
  delivery: DeliveryId = "standard",
) {
  const rates = shippingRates[currency];
  const promo = findPromo(promoCode);
  const discount = roundMoney(subtotal * (promo?.percentOff ?? 0), currency);
  const afterDiscount = subtotal - discount;

  let shipping = rates[delivery];
  if (subtotal === 0) shipping = 0;
  else if (promo?.freeShipping) shipping = 0;
  else if (delivery === "standard" && afterDiscount >= rates.freeOver) shipping = 0;

  return {
    currency,
    subtotal,
    discount,
    shipping,
    total: roundMoney(afterDiscount + shipping, currency),
    promo,
    freeOver: rates.freeOver,
    /** How much more to spend for free standard shipping (0 when reached). */
    toFreeShipping: Math.max(0, roundMoney(rates.freeOver - afterDiscount, currency)),
  };
}
