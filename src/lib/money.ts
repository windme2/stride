/**
 * Prices are stored in Thai baht. USD is shown at a fixed demo rate,
 * rounded to whole dollars like a real regional price list.
 */
export const currencies = ["USD", "THB"] as const;
export type Currency = (typeof currencies)[number];
export const defaultCurrency: Currency = "USD";

export const USD_RATE = 35;

/** Catalogue price (THB) → shelf price in the given currency. */
export function priceIn(thb: number, currency: Currency) {
  return currency === "THB" ? thb : Math.round(thb / USD_RATE);
}

const formatters: Record<Currency, Intl.NumberFormat> = {
  THB: new Intl.NumberFormat("en-US", { style: "currency", currency: "THB", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }),
  USD: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }),
};

const usdWhole = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function formatMoney(amount: number, currency: Currency) {
  if (currency === "USD" && Number.isInteger(amount)) return usdWhole.format(amount);
  return formatters[currency].format(amount);
}

/** Round to the currency's smallest display unit. */
export const roundMoney = (n: number, currency: Currency) =>
  currency === "THB" ? Math.round(n) : Math.round(n * 100) / 100;
