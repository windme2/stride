"use client";

import { MAX_QTY } from "@/lib/store";
import { Minus, Plus } from "./icons";
import { copy as t } from "@/lib/copy";

export function Quantity({
  value,
  onChange,
  min = 1,
  label,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  label?: string;
  size?: "sm" | "md";
}) {
  const btn = size === "sm" ? "size-8" : "size-10 sm:size-11";
  return (
    <div
      role="group"
      aria-label={label ?? t.product.quantity}
      className="inline-flex items-center rounded-full border border-ink/15"
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={t.product.decrease}
        className={`${btn} grid place-items-center rounded-full transition-colors hover:bg-ink/5 disabled:opacity-30`}
      >
        <Minus width={14} height={14} />
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        aria-label={t.product.increase}
        className={`${btn} grid place-items-center rounded-full transition-colors hover:bg-ink/5 disabled:opacity-30`}
      >
        <Plus width={14} height={14} />
      </button>
    </div>
  );
}
