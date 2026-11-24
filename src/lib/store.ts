/**
 * Client-side store for the demo: bag, wishlist, orders, account and
 * sign-ups. Persisted to localStorage and synced across tabs.
 *
 * It is a tiny external store read through `useSyncExternalStore`, so the
 * server (and the hydration pass) always render the empty state and the
 * saved state appears right after — no hydration mismatches.
 *
 * To connect a real backend later, replace the `actions` bodies with API
 * calls; components only depend on the hooks and actions exported here.
 */
import { useMemo, useSyncExternalStore } from "react";
import { getProduct, type Product } from "./catalog";
import { useCurrency } from "./currency";
import { priceIn, type Currency } from "./money";
import { computeTotals, findPromo, type DeliveryId } from "./pricing";

export const MAX_QTY = 10;

export type CartLine = {
  key: string;
  slug: string;
  size: string;
  color: string;
  qty: number;
};

export type Address = {
  firstName: string;
  lastName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  postcode: string;
  country: string;
};

export type PaymentMethod = "card" | "promptpay" | "cod";

/** `price` is the unit price in the order currency. */
export type OrderLine = CartLine & { name: string; price: number; image: string };

export type Order = {
  id: string;
  createdAt: string;
  email: string;
  address: Address;
  delivery: DeliveryId;
  payment: PaymentMethod;
  paymentLabel: string;
  promoCode: string | null;
  /** Currency every amount on this order is stored in. */
  currency: Currency;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
};

export type Account = { name: string; email: string; address?: Address };

export type UserReview = {
  id: string;
  name: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
};

export const MAX_COMPARE = 3;
const MAX_RECENT = 12;

type State = {
  cart: CartLine[];
  wishlist: string[];
  promo: string | null;
  orders: Order[];
  account: Account | null;
  newsletter: string | null;
  notify: string[];
  /** Product slugs, most recent first. */
  recent: string[];
  /** Up to MAX_COMPARE product slugs. */
  compare: string[];
  /** "slug|size" keys the shopper wants a back-in-stock email for. */
  restock: string[];
  /** Reviews written in this browser, keyed by product slug. */
  reviews: Record<string, UserReview[]>;
};

// v2: prices moved to THB + per-order currency; v1 data is discarded.
const KEY = "stride-demo:v2";

const EMPTY: State = {
  cart: [],
  wishlist: [],
  promo: null,
  orders: [],
  account: null,
  newsletter: null,
  notify: [],
  recent: [],
  compare: [],
  restock: [],
  reviews: {},
};

let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function parse(raw: string | null): State {
  if (!raw) return EMPTY;
  try {
    const data = { ...EMPTY, ...(JSON.parse(raw) as Partial<State>) };
    // Drop anything that refers to products that no longer exist.
    data.cart = data.cart.filter((l) => getProduct(l.slug));
    data.wishlist = data.wishlist.filter((s) => getProduct(s));
    data.recent = data.recent.filter((s) => getProduct(s));
    data.compare = data.compare.filter((s) => getProduct(s));
    return data;
  } catch {
    return EMPTY;
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    state = parse(localStorage.getItem(KEY));
  } catch {
    /* storage unavailable (private mode) — run in memory */
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    state = parse(e.newValue);
    emit();
  });
}

function emit() {
  for (const l of listeners) l();
}

function set(update: (s: State) => State) {
  load();
  state = update(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* quota / private mode — keep in memory */
  }
  emit();
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Select a slice of state. Selectors must return existing references. */
export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return selector(state);
    },
    () => selector(EMPTY),
  );
}

const noopSubscribe = () => () => {};
/** False during SSR / hydration, true once saved state can be read. */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/* ───────────── derived hooks ───────────── */

/** `unit` / `line` are in the active storefront currency. */
export type CartItem = CartLine & { product: Product; unit: number; line: number };

/** The bag priced in the shopper's selected currency. */
export function useCart(delivery: DeliveryId = "standard") {
  const cart = useStore((s) => s.cart);
  const promo = useStore((s) => s.promo);
  const { currency } = useCurrency();
  return useMemo(() => {
    const items: CartItem[] = cart.flatMap((l) => {
      const product = getProduct(l.slug);
      if (!product) return [];
      const unit = priceIn(product.price, currency);
      return [{ ...l, product, unit, line: unit * l.qty }];
    });
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => n + i.line, 0);
    return { items, count, ...computeTotals(subtotal, promo, currency, delivery) };
  }, [cart, promo, currency, delivery]);
}

export function useWishlist() {
  return useStore((s) => s.wishlist);
}

export function useIsWished(slug: string) {
  return useStore((s) => s.wishlist.includes(slug));
}

/* ───────────── actions ───────────── */

const lineKey = (slug: string, size: string, color: string) => `${slug}|${size}|${color}`;

function makeOrderId() {
  const rand = Math.random().toString(36).slice(2, 6);
  const time = Date.now().toString(36).slice(-4);
  return `STR-${time}${rand}`.toUpperCase();
}

export const actions = {
  addToCart(slug: string, size: string, color: string, qty = 1) {
    const key = lineKey(slug, size, color);
    set((s) => {
      const existing = s.cart.find((l) => l.key === key);
      const cart = existing
        ? s.cart.map((l) =>
            l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l,
          )
        : [...s.cart, { key, slug, size, color, qty: Math.min(MAX_QTY, qty) }];
      return { ...s, cart };
    });
  },

  setQty(key: string, qty: number) {
    set((s) => ({
      ...s,
      cart:
        qty <= 0
          ? s.cart.filter((l) => l.key !== key)
          : s.cart.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    }));
  },

  removeLine(key: string) {
    set((s) => ({ ...s, cart: s.cart.filter((l) => l.key !== key) }));
  },

  /** Returns true when the code is valid. */
  applyPromo(code: string) {
    const promo = findPromo(code);
    if (!promo) return false;
    set((s) => ({ ...s, promo: promo.code }));
    return true;
  },

  removePromo() {
    set((s) => ({ ...s, promo: null }));
  },

  toggleWishlist(slug: string) {
    let added = false;
    set((s) => {
      added = !s.wishlist.includes(slug);
      return {
        ...s,
        wishlist: added ? [...s.wishlist, slug] : s.wishlist.filter((x) => x !== slug),
      };
    });
    return added;
  },

  placeOrder(input: {
    email: string;
    address: Address;
    delivery: DeliveryId;
    payment: PaymentMethod;
    paymentLabel: string;
    currency: Currency;
  }): Order | null {
    load();
    const lines: OrderLine[] = state.cart.flatMap((l) => {
      const p = getProduct(l.slug);
      return p
        ? [{ ...l, name: p.name, price: priceIn(p.price, input.currency), image: p.image }]
        : [];
    });
    if (lines.length === 0) return null;

    const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
    const totals = computeTotals(subtotal, state.promo, input.currency, input.delivery);
    const order: Order = {
      ...input,
      id: makeOrderId(),
      createdAt: new Date().toISOString(),
      promoCode: totals.promo?.code ?? null,
      lines,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
    };

    set((s) => ({
      ...s,
      cart: [],
      promo: null,
      orders: [order, ...s.orders],
      account: s.account ? { ...s.account, address: input.address } : s.account,
    }));
    return order;
  },

  signIn(name: string, email: string) {
    set((s) => ({
      ...s,
      account: { ...s.account, name: name.trim(), email: email.trim().toLowerCase() },
    }));
  },

  signOut() {
    set((s) => ({ ...s, account: null }));
  },

  subscribeNewsletter(email: string) {
    set((s) => ({ ...s, newsletter: email.trim().toLowerCase() }));
  },

  notifyMe(slug: string) {
    set((s) => ({
      ...s,
      notify: s.notify.includes(slug) ? s.notify : [...s.notify, slug],
    }));
  },

  /** Remember a product page visit for "Recently viewed". */
  trackView(slug: string) {
    if (state.recent[0] === slug) return;
    set((s) => ({ ...s, recent: [slug, ...s.recent.filter((x) => x !== slug)].slice(0, MAX_RECENT) }));
  },

  clearRecent() {
    set((s) => ({ ...s, recent: [] }));
  },

  /** Returns what happened so the caller can give feedback. */
  toggleCompare(slug: string): "added" | "removed" | "full" {
    load();
    if (state.compare.includes(slug)) {
      set((s) => ({ ...s, compare: s.compare.filter((x) => x !== slug) }));
      return "removed";
    }
    if (state.compare.length >= MAX_COMPARE) return "full";
    set((s) => ({ ...s, compare: [...s.compare, slug] }));
    return "added";
  },

  clearCompare() {
    set((s) => ({ ...s, compare: [] }));
  },

  notifyRestock(slug: string, size: string) {
    const key = `${slug}|${size}`;
    set((s) => ({ ...s, restock: s.restock.includes(key) ? s.restock : [...s.restock, key] }));
  },

  addReview(slug: string, review: Omit<UserReview, "id" | "createdAt">) {
    const full: UserReview = {
      ...review,
      id: Math.random().toString(36).slice(2, 10),
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ ...s, reviews: { ...s.reviews, [slug]: [full, ...(s.reviews[slug] ?? [])] } }));
  },

  /** Wipes all demo data — handy before showing the demo to a client. */
  resetDemo() {
    set(() => EMPTY);
  },
};
