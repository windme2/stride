"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { actions, useStore } from "@/lib/store";
import { toast } from "@/lib/ui-store";
import { Check } from "../ui/icons";
import Link from "next/link";
import { SplitHeading } from "../ui/reveal";
import { copy as t } from "@/lib/copy";

export function Newsletter() {
  const subscribed = useStore((s) => s.newsletter);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setError(t.home.consentError);
      return;
    }
    actions.subscribeNewsletter(email);
    toast(t.home.subscribedToast);
  };

  return (
    <section className="container-x pb-12">
      <div className="relative overflow-hidden rounded-[2rem] bg-ember px-8 py-14 text-bone md:px-16 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-10 font-display text-[16rem] leading-none text-white/10 select-none"
        >
          10%
        </div>
        <div className="relative grid items-end gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-bone/80 uppercase">
              {t.home.newsletterEyebrow}
            </p>
            <SplitHeading
              lines={t.home.newsletterTitle}
              className="font-display mt-4 text-[clamp(2.6rem,5.5vw,4.75rem)] leading-[0.9] uppercase"
            />
            <p className="mt-5 max-w-md text-bone/85">
              {t.home.newsletterBody}
            </p>
          </div>

          {subscribed ? (
            <div className="rounded-3xl bg-bone p-6 text-ink" role="status">
              <p className="flex items-center gap-2 font-semibold">
                <Check width={18} height={18} className="shrink-0 text-ember" /> {t.home.subscribedAs(subscribed)}
              </p>
              <p className="mt-3 text-sm text-ink/65">{t.home.useCode}</p>
              <p className="font-display mt-1 text-4xl tracking-wide">WELCOME10</p>
              <Link
                href="/shop"
                className="mt-5 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bone hover:bg-ember"
              >
                {t.home.shopNow}
              </Link>
            </div>
          ) : (
            <form onSubmit={submit} className="w-full">
              <div className="flex items-center gap-2 rounded-full bg-bone p-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  {t.common.emailAddress}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.home.enterEmail}
                  className="w-full min-w-0 flex-1 bg-transparent px-3 text-ink outline-none placeholder:text-ink/40 sm:px-5"
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-coal sm:px-6 sm:py-4"
                >
                  {t.home.subscribe}
                </motion.button>
              </div>
              <label className="mt-4 flex items-start gap-3 px-2 text-sm text-bone/90">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    setError("");
                  }}
                  aria-describedby={error ? "newsletter-err" : undefined}
                  className="mt-0.5 size-4 shrink-0 accent-ink"
                />
                <span>
                  {t.home.consent[0]}{" "}
                  <Link href="/help/privacy" className="underline underline-offset-2">
                    {t.home.consent[1]}
                  </Link>
                  .
                </span>
              </label>
              {error && (
                <p id="newsletter-err" className="mt-2 px-2 text-sm font-semibold text-ink">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
