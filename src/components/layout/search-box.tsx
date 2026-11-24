"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { searchProducts } from "@/lib/catalog";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { Search } from "../ui/icons";

/** Search combobox with instant product suggestions. Enter opens /shop?q=… */
export function SearchBox({
  onNavigate,
  onEscape,
  onLeave,
  trailing,
  leading = <Search width={16} height={16} className="shrink-0 text-stone" />,
  autoFocus = false,
  className = "",
  inputClassName = "py-2",
  fieldClassName,
  onEmptySubmit,
}: {
  onNavigate?: () => void;
  /** Escape pressed while no suggestion list is open. */
  onEscape?: () => void;
  /** Focus left the search; `empty` tells whether anything was typed. */
  onLeave?: (empty: boolean) => void;
  /** Extra control rendered inside the field, after the input (e.g. a close button). */
  trailing?: ReactNode;
  /** Control before the input; defaults to a magnifier icon. */
  leading?: ReactNode;
  autoFocus?: boolean;
  className?: string;
  inputClassName?: string;
  /** Replaces the default field (pill) styling entirely. */
  fieldClassName?: string;
  /** Submitted with nothing typed. */
  onEmptySubmit?: () => void;
}) {
  const { money } = useCurrency();
  const router = useRouter();
  const listId = useId();
  const wrap = useRef<HTMLFormElement>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const results = q.trim() ? searchProducts(q).slice(0, 5) : [];
  const showList = open && q.trim().length > 0;

  const done = () => {
    setQ("");
    setOpen(false);
    setActive(-1);
    onNavigate?.();
  };

  const go = (path: string) => {
    router.push(path);
    done();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(-1, i - 1));
    } else if (e.key === "Escape") {
      if (showList) {
        setOpen(false);
        setActive(-1);
      } else onEscape?.();
    }
  };

  return (
    <form
      ref={wrap}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (active >= 0 && results[active]) go(`/products/${results[active].slug}`);
        else if (q.trim()) go(`/shop?q=${encodeURIComponent(q.trim())}`);
        else onEmptySubmit?.();
      }}
      onBlur={(e) => {
        if (wrap.current?.contains(e.relatedTarget as Node)) return;
        setOpen(false);
        onLeave?.(q.trim() === "");
      }}
      className={`relative ${className}`}
    >
      <label
        className={
          fieldClassName ??
          `flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-4 text-sm transition-colors focus-within:border-ink/40 ${inputClassName}`
        }
      >
        {leading}
        <span className="sr-only">{t.search.label}</span>
        <input
          type="search"
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={t.search.placeholder}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          className="w-full min-w-0 bg-transparent outline-none placeholder:text-stone [&::-webkit-search-cancel-button]:hidden"
        />
        {trailing}
      </label>

      {showList && (
        <div className="absolute top-full right-0 left-0 z-50 mt-2 min-w-72 overflow-hidden rounded-2xl border border-ink/[0.06] bg-bone shadow-[0_18px_40px_-12px_rgba(0,0,0,0.18)]">
          <ul id={listId} role="listbox" aria-label={t.search.suggestions}>
            {results.map((p, i) => (
              <li
                key={p.slug}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
              >
                <Link
                  href={`/products/${p.slug}`}
                  onClick={done}
                  tabIndex={-1}
                  className={`flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-sand ${
                    i === active ? "bg-sand" : ""
                  }`}
                >
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <Image src={p.image} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{p.name}</span>
                    <span className="block text-xs text-ink/50">
                      {p.brand} · {t.categories[p.category]}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold">{money(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
          {results.length === 0 ? (
            <p className="px-4 py-5 text-sm text-ink/60">{t.search.noMatch(q)}</p>
          ) : (
            <button
              type="submit"
              className="w-full border-t border-ink/10 px-4 py-3 text-left text-sm font-semibold hover:bg-sand"
            >
              {t.search.seeAll(q)}
            </button>
          )}
        </div>
      )}
    </form>
  );
}
