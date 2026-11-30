"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { trapFocus } from "./focus";
import { Close } from "./icons";
import { copy as t } from "@/lib/copy";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Accessible side panel: modal dialog semantics, Escape / backdrop to close,
 * focus moved in on open and restored on close, page scroll locked.
 */
export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  hideTitle = false,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "left" | "right";
  /** Keep the title as the dialog's accessible name but don't show it. */
  hideTitle?: boolean;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panel.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) trapFocus(e, panel.current);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open, onClose]);

  const offscreen = side === "right" ? "100%" : "-100%";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            initial={{ x: offscreen }}
            animate={{ x: 0 }}
            exit={{ x: offscreen }}
            transition={{ duration: 0.45, ease }}
            className={`absolute top-0 flex h-full w-full max-w-md flex-col bg-bone shadow-2xl outline-none ${
              side === "right" ? "right-0" : "left-0"
            }`}
          >
            <div
              className={
                hideTitle
                  ? "flex h-16 shrink-0 items-center justify-end px-4"
                  : "flex items-center justify-between border-b border-ink/10 px-6 py-5"
              }
            >
              {!hideTitle && <p className="font-display text-2xl uppercase">{title}</p>}
              <button
                onClick={onClose}
                aria-label={t.common.close}
                className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink/5"
              >
                <Close />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{children}</div>
            {footer ? <div className="border-t border-ink/10 p-6">{footer}</div> : null}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
