/** Ephemeral UI state (not persisted): cart drawer, quick view and toasts. */
import { useSyncExternalStore } from "react";

export type Toast = {
  id: number;
  message: string;
  action?: { label: string; href: string };
};

type UIState = { cartOpen: boolean; quickView: string | null; guestCheckout: boolean; toasts: Toast[] };

const INITIAL: UIState = { cartOpen: false, quickView: null, guestCheckout: false, toasts: [] };
let ui: UIState = INITIAL;
const listeners = new Set<() => void>();
let nextId = 1;

function set(update: (s: UIState) => UIState) {
  ui = update(ui);
  for (const l of listeners) l();
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useUI<T>(selector: (s: UIState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(ui),
    () => selector(INITIAL),
  );
}

export const openCart = () => set((s) => ({ ...s, cartOpen: true }));
export const closeCart = () => set((s) => ({ ...s, cartOpen: false }));

export const openQuickView = (slug: string) => set((s) => ({ ...s, quickView: slug }));
export const closeQuickView = () => set((s) => ({ ...s, quickView: null }));

/** Session-only choice to skip sign-in at checkout. */
export const setGuestCheckout = (guestCheckout: boolean) => set((s) => ({ ...s, guestCheckout }));

export function toast(message: string, action?: Toast["action"]) {
  const id = nextId++;
  set((s) => ({ ...s, toasts: [...s.toasts.slice(-2), { id, message, action }] }));
  setTimeout(() => dismissToast(id), 3800);
}

export function dismissToast(id: number) {
  set((s) => ({ ...s, toasts: s.toasts.filter((t) => t.id !== id) }));
}
