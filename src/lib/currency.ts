/**
 * Shopper's display currency, persisted in localStorage and shared by every
 * price on the page. `version` only bumps on an explicit switch, which is what
 * tells <RollingPrice> to play its odometer animation.
 */
import { useSyncExternalStore } from "react";
import { currencies, defaultCurrency, formatMoney, priceIn, type Currency } from "./money";

const KEY = "stride-currency";

type CurrencyState = { currency: Currency; version: number };
const SERVER: CurrencyState = { currency: defaultCurrency, version: 0 };

let state: CurrencyState = SERVER;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && (currencies as readonly string[]).includes(saved)) {
      state = { currency: saved as Currency, version: 0 };
    }
  } catch {
    /* storage unavailable */
  }
}

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function setCurrency(currency: Currency) {
  load();
  if (currency === state.currency) return;
  state = { currency, version: state.version + 1 };
  try {
    localStorage.setItem(KEY, currency);
  } catch {
    /* ignore */
  }
  for (const l of listeners) l();
}

export function useCurrency() {
  const s = useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => SERVER,
  );
  return {
    currency: s.currency,
    /** Bumps on each user switch — drives the rolling price animation. */
    version: s.version,
    /** Catalogue (THB) price → formatted in the active currency. */
    money: (thb: number) => formatMoney(priceIn(thb, s.currency), s.currency),
    /** Format an amount already in `cur` (default: active currency). */
    format: (amount: number, cur: Currency = s.currency) => formatMoney(amount, cur),
  };
}
