"use client";

import { useCurrency } from "@/lib/currency";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Odometer-style price, pure CSS (no JS animation per digit, so switching
 * currency doesn't block the main thread). Each digit is a 0–9 strip in a
 * one-line window:
 *  - currency switch → columns remount and play `price-roll` from 0, right-most first
 *  - value change in the same currency (bag totals) → CSS transition to the new digit
 */
export function RollingPrice({ text, className = "" }: { text: string; className?: string }) {
  const { currency, version } = useCurrency();
  const chars = [...text];
  const generation = `${currency}-${version}`;
  // Only animate the remount when the shopper switched (not on first load / hydration).
  const rollIn = version > 0;

  return (
    <span className={`relative inline-flex tabular-nums ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex select-none">
        {chars.map((ch, i) => {
          const fromRight = chars.length - i;
          if (!/\d/.test(ch)) {
            return (
              <span
                key={`${generation}-c${fromRight}-${ch}`}
                className={`inline-block whitespace-pre ${rollIn ? "price-fade" : ""}`}
              >
                {ch}
              </span>
            );
          }
          return (
            <span key={`${generation}-d${fromRight}`} className="inline-block h-[1lh] overflow-hidden">
              <span
                className={`flex flex-col transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                  rollIn ? "price-roll" : ""
                }`}
                style={{ transform: `translateY(-${Number(ch) * 10}%)`, animationDelay: `${fromRight * 45}ms` }}
              >
                {DIGITS.map((d) => (
                  <span key={d} className="block h-[1lh]">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
