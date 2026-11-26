"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { computeTotals, deliveryIds, type DeliveryId } from "@/lib/pricing";
import { actions, type Address, type PaymentMethod, useCart, useHydrated, useStore } from "@/lib/store";
import { PromoForm, SummaryRows } from "../cart/cart-parts";
import { CheckoutGate } from "./checkout-gate";
import { setGuestCheckout, useUI } from "@/lib/ui-store";
import { EmptyState, Skeleton } from "../ui/bits";
import { Field, SelectField } from "../ui/field";
import { Lock } from "../ui/icons";
import Link from "next/link";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";

/** Sample details used for anything the shopper leaves blank — this is a demo checkout. */
const SAMPLE = {
  email: "guest@stride.co",
  firstName: "Alex",
  lastName: "Rivera",
  phone: "081 234 5678",
  line1: "Bangna",
  city: "Bangkok",
  postcode: "10260",
  card: "4242424242424242",
};

const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);

/* ───────────── card helpers (demo-grade validation) ───────────── */

const digits = (s: string) => s.replace(/\D/g, "");
const formatCard = (s: string) => digits(s).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
const formatExpiry = (s: string) => {
  const d = digits(s).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
function luhn(num: string) {
  let sum = 0;
  let dbl = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let n = Number(num[i]);
    if (dbl && (n *= 2) > 9) n -= 9;
    sum += n;
    dbl = !dbl;
  }
  return num.length >= 13 && sum % 10 === 0;
}
function expiryValid(exp: string) {
  const [mm, yy] = exp.split("/").map(Number);
  if (!mm || yy === undefined || Number.isNaN(yy) || mm < 1 || mm > 12) return false;
  const now = new Date();
  const year = 2000 + yy;
  return year > now.getFullYear() || (year === now.getFullYear() && mm >= now.getMonth() + 1);
}

/* ───────────── form ───────────── */

export function CheckoutForm() {
  const c = t.checkout;
  const { format, currency } = useCurrency();
  const router = useRouter();
  const hydrated = useHydrated();
  const [delivery, setDelivery] = useState<DeliveryId>("standard");
  const cart = useCart(delivery);
  const account = useStore((s) => s.account);
  const promoCode = useStore((s) => s.promo);
  const guest = useUI((s) => s.guestCheckout);
  const countries = c.countries;

  // `null` = untouched → fall back to what we know about the signed-in shopper.
  const [emailInput, setEmail] = useState<string | null>(null);
  const [addressInput, setAddress] = useState<Address | null>(null);
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvc: "" });
  // Fields are optional; a hint only appears once a field was left with an invalid value.
  const [touched, setTouched] = useState<Set<string>>(() => new Set());
  const [submitting, setSubmitting] = useState(false);

  const email = emailInput ?? account?.email ?? "";
  const address: Address = addressInput ??
    account?.address ?? {
      firstName: account?.name.split(" ")[0] ?? "",
      lastName: account?.name.split(" ").slice(1).join(" ") ?? "",
      phone: "",
      line1: "",
      line2: "",
      city: "",
      postcode: "",
      country: countries[0],
    };

  if (!hydrated) return <Skeleton className="h-[36rem]" />;

  if (cart.items.length === 0 && !submitting) {
    return <EmptyState title={c.nothing} body={c.nothingBody} action={{ label: c.browse, href: "/shop" }} />;
  }

  // Ask returning shoppers to sign in first; guests can skip.
  if (!account && !guest && !submitting) return <CheckoutGate />;

  // The first country in each list is Thailand.
  const codAllowed = address.country === countries[0];
  const payments: { id: PaymentMethod; label: string; detail: string }[] = [
    { id: "card", label: c.card, detail: c.cardDetail },
    { id: "promptpay", label: c.promptpay, detail: c.promptpayDetail },
    { id: "cod", label: c.cod, detail: codAllowed ? c.codDetail : c.codUnavailable },
  ];

  const setAddr = (k: keyof Address, v: string) => setAddress({ ...address, [k]: v });
  const touch = (k: string) => setTouched((prev) => new Set(prev).add(k));

  /** Format checks for non-empty values only — blank is always allowed. */
  const problems: Partial<Record<string, string>> = {
    email: email && !isEmail(email) ? t.common.invalidEmail : undefined,
    phone: address.phone && digits(address.phone).length < 9 ? c.phoneInvalid : undefined,
    postcode: address.postcode && !/^\d{4,6}$/.test(address.postcode.trim()) ? c.postcodeInvalid : undefined,
    cardNumber: card.number && !luhn(digits(card.number)) ? c.cardInvalid : undefined,
    cardExpiry: card.expiry && !expiryValid(card.expiry) ? c.expiryInvalid : undefined,
    cardCvc: card.cvc && !/^\d{3,4}$/.test(card.cvc) ? c.cvcInvalid : undefined,
  };
  const errorFor = (k: string) => (touched.has(k) ? problems[k] : undefined);

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200)); // simulate payment processing

    // Never block the demo: anything blank or malformed falls back to sample details.
    const pick = (v: string, fallback: string, ok = true) => (v.trim() && ok ? v.trim() : fallback);
    const finalAddress: Address = {
      ...address,
      firstName: pick(address.firstName, SAMPLE.firstName),
      lastName: pick(address.lastName, SAMPLE.lastName),
      phone: pick(address.phone, SAMPLE.phone, !problems.phone),
      line1: pick(address.line1, SAMPLE.line1),
      city: pick(address.city, SAMPLE.city),
      postcode: pick(address.postcode, SAMPLE.postcode, !problems.postcode),
    };
    const cardDigits = luhn(digits(card.number)) ? digits(card.number) : SAMPLE.card;
    const method: PaymentMethod = payment === "cod" && !codAllowed ? "card" : payment;
    const paymentLabel =
      method === "card" ? c.cardEnding(cardDigits.slice(-4)) : payments.find((p) => p.id === method)!.label;
    const order = actions.placeOrder({
      email: pick(email, SAMPLE.email, isEmail(email)),
      address: finalAddress,
      delivery,
      payment: method,
      paymentLabel,
      currency,
    });
    if (order) router.push(`/checkout/success?order=${order.id}`);
    else setSubmitting(false);
  };

  const field = (k: keyof Address) => ({
    name: k,
    value: address[k],
    onChange: (e: { target: { value: string } }) => setAddr(k, e.target.value),
    onBlur: () => touch(k),
    error: errorFor(k),
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-10 lg:col-span-7">
        <p className="rounded-2xl border border-dashed border-ember/50 bg-ember/5 px-4 py-3 text-sm">{c.demoNote}</p>

        <Section title={c.contact} step={1}>
          <p className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-sand/60 px-4 py-3 text-sm">
            {account ? (
              <>
                <span>{t.checkoutGate.signedInAs(account.name)}</span>
                <button
                  type="button"
                  onClick={() => actions.signOut()}
                  className="font-semibold text-ink/60 underline-offset-4 hover:text-ink hover:underline"
                >
                  {t.checkoutGate.notYou}
                </button>
              </>
            ) : (
              <>
                <span>{t.checkoutGate.asGuest}</span>
                <button
                  type="button"
                  onClick={() => setGuestCheckout(false)}
                  className="font-semibold text-ink/60 underline-offset-4 hover:text-ink hover:underline"
                >
                  {t.checkoutGate.signInInstead}
                </button>
              </>
            )}
          </p>
          <Field
            label={t.common.email}
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => touch("email")}
            error={errorFor("email")}
            hint={c.emailHint}
          />
        </Section>

        <Section title={c.shippingAddress} step={2}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={c.firstName} autoComplete="given-name" {...field("firstName")} />
            <Field label={c.lastName} autoComplete="family-name" {...field("lastName")} />
            <Field className="sm:col-span-2" label={c.address} autoComplete="address-line1" {...field("line1")} />
            <Field className="sm:col-span-2" label={c.address2} autoComplete="address-line2" {...field("line2")} />
            <Field label={c.city} autoComplete="address-level2" {...field("city")} />
            <Field label={c.postcode} inputMode="numeric" autoComplete="postal-code" {...field("postcode")} />
            <SelectField
              label={c.country}
              name="country"
              autoComplete="country-name"
              options={countries}
              value={countries.includes(address.country) ? address.country : countries[0]}
              onChange={(e) => setAddr("country", e.target.value)}
            />
            <Field label={c.phone} type="tel" autoComplete="tel" {...field("phone")} />
          </div>
        </Section>

        <Section title={c.delivery} step={3}>
          <div className="grid gap-3">
            {deliveryIds.map((id) => (
              <Choice
                key={id}
                name="delivery"
                checked={delivery === id}
                onChange={() => setDelivery(id)}
                label={id === "standard" ? c.standard : c.express}
                detail={id === "standard" ? c.standardDetail : c.expressDetail}
                aside={(() => {
                  const fee = computeTotals(cart.subtotal, promoCode, currency, id).shipping;
                  return fee === 0 ? t.cart.free : format(fee);
                })()}
              />
            ))}
          </div>
        </Section>

        <Section title={c.payment} step={4}>
          <div className="grid gap-3">
            {payments.map((p) => (
              <Choice
                key={p.id}
                name="payment"
                checked={payment === p.id}
                onChange={() => setPayment(p.id)}
                label={p.label}
                detail={p.detail}
                disabled={p.id === "cod" && !codAllowed}
              />
            ))}
          </div>

          {payment === "card" && (
            <div className="mt-5 grid gap-4 rounded-3xl border border-ink/10 p-5 sm:grid-cols-2">
              <Field
                className="sm:col-span-2"
                label={c.cardNumber}
                name="cardNumber"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                value={card.number}
                onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })}
                onBlur={() => touch("cardNumber")}
                error={errorFor("cardNumber")}
              />
              <Field className="sm:col-span-2" label={c.cardName} name="cardName" autoComplete="cc-name" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })}  />
              <Field label={c.expiry} name="cardExpiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} onBlur={() => touch("cardExpiry")} error={errorFor("cardExpiry")} />
              <Field label={c.cvc} name="cardCvc" inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: digits(e.target.value).slice(0, 4) })} onBlur={() => touch("cardCvc")} error={errorFor("cardCvc")} />
            </div>
          )}
          {payment === "promptpay" && <p className="mt-4 rounded-2xl bg-sand/60 p-4 text-sm text-ink/70">{c.promptpayNote}</p>}
        </Section>
      </div>

      <aside className="lg:col-span-5">
        <div className="space-y-5 rounded-[2rem] bg-sand/60 p-6 md:p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-3xl uppercase">{c.orderSummary}</h2>
          <ul className="space-y-4">
            {cart.items.map((i) => (
              <li key={i.key} className="flex items-center gap-4">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                  <Image src={i.product.image} alt="" fill sizes="64px" className="object-cover" />
                  <span className="absolute top-0 right-0 grid min-w-5 place-items-center rounded-bl-lg bg-ink px-1 text-[10px] leading-5 font-bold text-bone">
                    {i.qty}
                  </span>
                </span>
                <span className="min-w-0 flex-1 text-sm">
                  <span className="block truncate font-semibold">{i.product.name}</span>
                  <span className="text-ink/55">
                    {i.color} · US {i.size}
                  </span>
                </span>
                <span className="text-sm font-semibold">{format(i.line)}</span>
              </li>
            ))}
          </ul>
          <PromoForm />
          <SummaryRows {...cart} />
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-bone transition-colors hover:bg-ember disabled:cursor-wait disabled:bg-ink/60"
          >
            {submitting ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-bone/30 border-t-bone" />
                {c.processing}
              </>
            ) : (
              <>
                <Lock width={16} height={16} /> {c.placeOrder(format(cart.total))}
              </>
            )}
          </button>
          <p className="text-center text-xs text-ink/50">
            {c.agree[0]}{" "}
            <Link href="/help/terms" className="underline">
              {c.agree[1]}
            </Link>{" "}
            {c.agree[2]}{" "}
            <Link href="/help/privacy" className="underline">
              {c.agree[3]}
            </Link>
          </p>
        </div>
      </aside>
    </form>
  );
}

function Section({ title, step, children }: { title: string; step: number; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-5 flex items-center gap-3">
        <span className="grid size-8 place-items-center rounded-full bg-ink text-sm font-bold text-bone">{step}</span>
        <span className="font-display text-2xl uppercase">{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

function Choice({
  name,
  checked,
  onChange,
  label,
  detail,
  aside,
  disabled = false,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  detail: string;
  aside?: string;
  disabled?: boolean;
}) {
  return (
    <label
      className={`flex items-center gap-4 rounded-2xl border px-5 py-4 transition-colors ${
        checked ? "border-ink bg-white/70" : "border-ink/15"
      } ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-ink/40"}`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} disabled={disabled} className="size-4 accent-ink" />
      <span className="flex-1">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs text-ink/55">{detail}</span>
      </span>
      {aside && <span className="text-sm font-semibold">{aside}</span>}
    </label>
  );
}
