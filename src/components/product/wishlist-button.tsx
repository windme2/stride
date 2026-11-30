"use client";

import { motion } from "motion/react";
import { getProduct } from "@/lib/catalog";
import { actions, useIsWished } from "@/lib/store";
import { toast } from "@/lib/ui-store";
import { Heart } from "../ui/icons";
import { copy as t } from "@/lib/copy";

export function WishlistButton({
  slug,
  variant = "floating",
}: {
  slug: string;
  variant?: "floating" | "outline";
}) {
  const wished = useIsWished(slug);
  const name = getProduct(slug)?.name ?? "";

  const onClick = () => {
    const added = actions.toggleWishlist(slug);
    toast(
      added ? t.product.savedToast(name) : t.product.removedToast(name),
      added ? { label: t.product.view, href: "/wishlist" } : undefined,
    );
  };

  if (variant === "outline") {
    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={onClick}
        aria-pressed={wished}
        aria-label={wished ? t.product.remove : t.product.save}
        className={`grid size-12 shrink-0 place-items-center rounded-full border transition-colors sm:size-14 ${
          wished ? "border-ember bg-ember text-bone" : "border-ink/15 hover:border-ink"
        }`}
      >
        <Heart fill={wished ? "currentColor" : "none"} />
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.8 }}
      onClick={onClick}
      aria-pressed={wished}
      aria-label={wished ? t.product.removeNamed(name) : t.product.saveNamed(name)}
      className={`grid size-9 place-items-center rounded-full backdrop-blur-md transition-colors ${
        wished ? "bg-ember text-bone" : "bg-bone/80 text-ink hover:bg-bone"
      }`}
    >
      <Heart width={16} height={16} fill={wished ? "currentColor" : "none"} />
    </motion.button>
  );
}
