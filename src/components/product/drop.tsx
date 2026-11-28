"use client";

import { useEffect, useState, type FormEvent } from "react";
import { actions, useStore } from "@/lib/store";
import { toast } from "@/lib/ui-store";
import { ArrowUpRight, Check } from "../ui/icons";
import { copy as t } from "@/lib/copy";

/** Drops go live every Friday at 10:00 Bangkok time (UTC+7 → 03:00 UTC). */
export function nextDropTime(now: number) {
  const d = new Date(now);
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 3));
  t.setUTCDate(t.getUTCDate() + ((5 - t.getUTCDay() + 7) % 7));
  if (t.getTime() <= now) t.setUTCDate(t.getUTCDate() + 7);
  return t.getTime();
}

export function useDropCountdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    // Computed on the client only so the prerendered HTML stays deterministic.
    const tick = () => {
      const now = Date.now();
      setLeft(nextDropTime(now) - now);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const fmt = (n: number) => (left === null ? "--" : String(n).padStart(2, "0"));
  const ms = left ?? 0;
  return [
    fmt(Math.floor(ms / 86_400_000)),
    fmt(Math.floor(ms / 3_600_000) % 24),
    fmt(Math.floor(ms / 60_000) % 60),
    fmt(Math.floor(ms / 1000) % 60),
  ];
}

export function Countdown({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const values = useDropCountdown();
  const box =
    tone === "dark"
      ? "border-bone/15 bg-bone/5 backdrop-blur-md"
      : "border-ink/10 bg-white/60";
  return (
    <div className="flex max-w-sm gap-2 sm:gap-3" role="timer" aria-label={t.drop.timer}>
      {t.drop.units.map((label, i) => (
        <div key={label} className={`min-w-0 flex-1 rounded-2xl border py-3 text-center sm:max-w-20 ${box}`}>
          <p className="font-display text-[clamp(1.5rem,8vw,1.875rem)] tabular-nums md:text-4xl">{values[i]}</p>
          <p
            className={`mt-1 text-[10px] tracking-widest uppercase ${
              tone === "dark" ? "text-bone/60" : "text-ink/50"
            }`}
          >
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}

export function NotifyForm({ slug, tone = "dark" }: { slug: string; tone?: "dark" | "light" }) {
  const account = useStore((s) => s.account);
  const notified = useStore((s) => s.notify.includes(slug));
  const [email, setEmail] = useState("");
  const value = email || account?.email || "";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    actions.notifyMe(slug);
    toast(t.drop.toast(value));
  };

  if (notified) {
    return (
      <p
        className={`inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm font-semibold ${
          tone === "dark" ? "bg-bone/10 text-bone" : "bg-ink/5"
        }`}
      >
        <Check width={18} height={18} className="shrink-0 text-ember" /> {t.drop.onList}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-md">
      <label htmlFor={`notify-${slug}`} className="sr-only">
        {t.common.emailAddress}
      </label>
      <div
        className={`flex items-center gap-2 rounded-full p-1.5 ${
          tone === "dark" ? "bg-bone" : "border border-ink/15 bg-white/70"
        }`}
      >
        <input
          id={`notify-${slug}`}
          type="email"
          required
          value={value}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.drop.yourEmail}
          className="w-full min-w-0 flex-1 bg-transparent px-3 text-sm text-ink outline-none placeholder:text-ink/40 sm:px-4"
        />
        <button className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-ink py-3 pr-3 pl-5 text-sm font-semibold text-bone transition-colors hover:bg-ember">
          {t.drop.notify}
          <span className="grid size-7 place-items-center rounded-full bg-bone text-ink transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight width={14} height={14} />
          </span>
        </button>
      </div>
    </form>
  );
}
