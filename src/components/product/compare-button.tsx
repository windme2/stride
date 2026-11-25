"use client";

import { getProduct } from "@/lib/catalog";
import { copy as t } from "@/lib/copy";
import { actions, useStore } from "@/lib/store";
import { toast } from "@/lib/ui-store";
import { Check, Compare } from "../ui/icons";

function toggle(slug: string) {
  const result = actions.toggleCompare(slug);
  if (result === "full") toast(t.compare.full, { label: t.compare.go, href: "/compare" });
}

/** Text toggle used on the product page / quick view. */
export function CompareButton({ slug }: { slug: string }) {
  const on = useStore((s) => s.compare.includes(slug));
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={on}
      className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
        on ? "text-ember" : "text-ink/60 hover:text-ink"
      }`}
    >
      {on ? <Check width={16} height={16} /> : <Compare width={16} height={16} />}
      {on ? t.compare.added : t.compare.add}
    </button>
  );
}

/** Round icon toggle used on product cards. */
export function CompareIconButton({ slug }: { slug: string }) {
  const on = useStore((s) => s.compare.includes(slug));
  const name = getProduct(slug)?.name ?? "";
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={on}
      aria-label={t.compare.toggle(name)}
      title={t.compare.add}
      className={`grid size-9 place-items-center rounded-full backdrop-blur-md transition-colors ${
        on ? "bg-ink text-bone" : "bg-bone/80 text-ink hover:bg-bone"
      }`}
    >
      <Compare width={16} height={16} />
    </button>
  );
}
