"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";
import { actions, useCart } from "@/lib/store";
import { setGuestCheckout, toast } from "@/lib/ui-store";
import { Field } from "../ui/field";
import { ArrowRight, Bag, Lock } from "../ui/icons";
import { RollingPrice } from "../ui/rolling-price";
import { buttonClass } from "../ui/styles";

const DEMO = { name: "Alex Rivera", email: "alex@stride.co" };

/**
 * Checkout entry: sign in (recommended) or continue as guest. Guest checkout
 * stays available — forcing account creation is a top cause of abandonment.
 */
export function CheckoutGate() {
  const g = t.checkoutGate;
  const { format } = useCurrency();
  const cart = useCart();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const signIn = (name: string, email: string) => {
    actions.signIn(name, email);
    toast(t.account.welcomeBack(name.split(" ")[0]));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = t.common.invalidEmail;
    if (form.password.length < 6) err.password = t.account.passwordShort;
    setErrors(err);
    if (Object.keys(err).length) return;
    const name = form.email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    signIn(name, form.email);
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sand/60 px-5 py-4 text-sm">
        <span className="flex items-center gap-2">
          <Bag width={18} height={18} className="text-ember" />
          {g.bagSummary(cart.count)} ·{" "}
          <b>
            <RollingPrice text={format(cart.subtotal)} />
          </b>
        </span>
        <Link href="/cart" className="font-semibold underline-offset-4 hover:underline">
          {g.editBag}
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.25fr_1fr]">
        <form onSubmit={submit} noValidate className="rounded-[2rem] border border-ink/10 p-6 md:p-8">
          <p className="flex items-center gap-2 font-display text-2xl uppercase">
            <Lock width={20} height={20} className="text-ember" /> {g.signInTitle}
          </p>
          <p className="mt-2 text-sm text-ink/60">{g.signInBody}</p>
          <div className="mt-6 space-y-4">
            <Field
              label={t.common.email}
              name="gate-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />
            <Field
              label={t.account.password}
              name="gate-password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
              hint={t.account.passwordHint}
            />
          </div>
          <button className={`${buttonClass.primary} mt-6 w-full`}>
            {g.signIn} <ArrowRight width={16} height={16} />
          </button>
          <p className="mt-4 text-center text-xs text-ink/50">
            {g.or}{" "}
            <button
              type="button"
              onClick={() => signIn(DEMO.name, DEMO.email)}
              className="font-semibold text-ink underline underline-offset-4 hover:text-ember"
            >
              {g.demoAccount}
            </button>
          </p>
        </form>

        <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-ink p-6 text-bone md:p-8">
          <div>
            <p className="font-display text-2xl uppercase">{g.guestTitle}</p>
            <p className="mt-2 text-sm text-bone/70">{g.guestBody}</p>
          </div>
          <button
            onClick={() => setGuestCheckout(true)}
            className={`${buttonClass.secondary} w-full border-bone/25 text-bone hover:border-bone hover:bg-bone hover:text-ink`}
          >
            {g.guest}
          </button>
        </div>
      </div>
    </div>
  );
}
