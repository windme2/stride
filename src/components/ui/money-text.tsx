"use client";

import { useCurrency } from "@/lib/currency";
import { shippingRates } from "@/lib/pricing";

/**
 * Renders copy containing {free}, {standard} and {express} placeholders with
 * the shipping amounts for the shopper's selected currency.
 */
export function ShippingText({ text }: { text: string }) {
  const { currency, format } = useCurrency();
  const r = shippingRates[currency];
  return (
    <>
      {text
        .replaceAll("{free}", format(r.freeOver))
        .replaceAll("{standard}", format(r.standard))
        .replaceAll("{express}", format(r.express))}
    </>
  );
}
