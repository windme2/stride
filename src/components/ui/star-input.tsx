"use client";

import { useState } from "react";
import { copy as t } from "@/lib/copy";
import { Star } from "./icons";

/** Accessible 1–5 star picker (radio group) with hover preview. */
export function StarInput({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div role="radiogroup" aria-label={t.reviewsUi.yourRating} className="flex gap-1" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={t.reviewsUi.rate(n)}
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(n)}
          className="rounded transition-transform hover:scale-110"
        >
          <Star width={28} height={28} className={n <= shown ? "text-ember" : "text-ink/15"} />
        </button>
      ))}
    </div>
  );
}
