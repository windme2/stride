"use client";

import Link from "next/link";
import { buttonClass } from "@/components/ui/styles";

/** Route-level error boundary — keeps the header/footer and offers a retry. */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow">Something went wrong</p>
        <h1 className="font-display mt-3 text-4xl uppercase md:text-6xl">We tripped.</h1>
        <p className="mx-auto mt-4 max-w-sm text-ink/60">
          This page hit an unexpected error. Try again, or head back to the shop.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className={buttonClass.primary}>
            Try again
          </button>
          <Link href="/shop" className={buttonClass.secondary}>
            Back to shop
          </Link>
        </div>
      </div>
    </section>
  );
}
