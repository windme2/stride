"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { formatDate } from "@/lib/format";
import { actions, useHydrated, useStore, useWishlist } from "@/lib/store";
import { toast } from "@/lib/ui-store";
import { OrderLines, OrderMeta } from "../checkout/order-details";
import { OrderStatus } from "../checkout/order-tracking";
import { SummaryRows } from "../cart/cart-parts";
import { EmptyState, Skeleton } from "../ui/bits";
import { Field } from "../ui/field";
import { ChevronDown, Heart, Package, User } from "../ui/icons";
import Link from "next/link";
import { buttonClass } from "../ui/styles";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";

export function AccountView() {
  const hydrated = useHydrated();
  const account = useStore((s) => s.account);

  if (!hydrated) return <Skeleton />;
  return account ? <Dashboard /> : <SignIn />;
}

function SignIn() {
  const a = t.account;
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (mode === "register" && !form.name.trim()) err.name = t.common.required;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = t.common.invalidEmail;
    if (form.password.length < 6) err.password = a.passwordShort;
    setErrors(err);
    if (Object.keys(err).length) return;

    const name = form.name.trim() || form.email.split("@")[0];
    actions.signIn(name, form.email);
    toast(mode === "register" ? a.welcomeNew(name) : a.welcomeBack(name));
    // Only follow same-site relative paths.
    if (next?.startsWith("/") && !next.startsWith("//")) router.push(next);
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
      <div className="rounded-[2rem] border border-ink/10 p-6 md:p-10">
        <div role="group" aria-label={a.toggle} className="flex gap-1 rounded-full bg-sand/70 p-1">
          {(["signin", "register"] as const).map((m) => (
            <button
              key={m}
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m);
                setErrors({});
              }}
              className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition-colors ${
                mode === m ? "bg-ink text-bone" : "text-ink/60 hover:text-ink"
              }`}
            >
              {m === "signin" ? a.signIn : a.register}
            </button>
          ))}
        </div>
        <form onSubmit={submit} noValidate className="mt-8 space-y-4">
          {mode === "register" && (
            <Field label={a.fullName} name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
          )}
          <Field label={t.common.email} name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
          <Field
            label={a.password}
            name="password"
            type="password"
            autoComplete={mode === "register" ? "new-password" : "current-password"}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            hint={a.passwordHint}
          />
          <button className={`${buttonClass.primary} w-full`}>
            {mode === "signin" ? a.signIn : a.register}
          </button>
        </form>
      </div>
      <div className="flex flex-col justify-center rounded-[2rem] bg-ink p-8 text-bone md:p-12">
        <p className="font-display text-4xl leading-[0.95] uppercase md:text-5xl">
          {a.membersGet[0]} <span className="text-ember">{a.membersGet[1]}</span>
        </p>
        <ul className="mt-8 space-y-4 text-sm text-bone/80">
          {[Package, Heart, User].map((Icon, i) => (
            <li key={i} className="flex gap-3">
              <Icon className="shrink-0 text-ember" /> {a.perks[i]}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Dashboard() {
  const a = t.account;
  const { format } = useCurrency();
  const account = useStore((s) => s.account)!;
  const orders = useStore((s) => s.orders);
  const wishCount = useWishlist().length;
  const [open, setOpen] = useState<string | null>(orders[0]?.id ?? null);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-[2rem] bg-ink p-8 text-bone">
          <span className="grid size-14 place-items-center rounded-full bg-ember font-display text-2xl uppercase">
            {account.name.slice(0, 1)}
          </span>
          <p className="mt-5 text-xl font-bold">{account.name}</p>
          <p className="text-sm text-bone/60">{account.email}</p>
          <button
            onClick={() => {
              actions.signOut();
              toast(a.signedOut);
            }}
            className="mt-6 rounded-full border border-bone/20 px-5 py-2 text-sm font-semibold hover:bg-bone hover:text-ink"
          >
            {a.signOut}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-sand/60 p-5">
            <p className="font-display text-4xl">{orders.length}</p>
            <p className="text-sm text-ink/60">{a.orders}</p>
          </div>
          <Link href="/wishlist" className="rounded-3xl bg-sand/60 p-5 transition-colors hover:bg-sand">
            <p className="font-display text-4xl">{wishCount}</p>
            <p className="text-sm text-ink/60">{t.wishlist.title}</p>
          </Link>
        </div>
        {account.address && (
          <div className="rounded-3xl border border-ink/10 p-5 text-sm">
            <p className="eyebrow mb-2">{a.savedAddress}</p>
            <p className="leading-relaxed">
              {account.address.firstName} {account.address.lastName}
              <br />
              {account.address.line1}, {account.address.city} {account.address.postcode}
              <br />
              {account.address.country}
            </p>
          </div>
        )}
      </aside>

      <section className="lg:col-span-8" aria-label={a.history}>
        <h2 className="font-display text-3xl uppercase">{a.history}</h2>
        {orders.length === 0 ? (
          <div className="mt-6">
            <EmptyState title={a.noOrders} body={a.noOrdersBody} action={{ label: t.cart.startShopping, href: "/shop" }} />
          </div>
        ) : (
          <ul className="mt-6 space-y-3">
            {orders.map((o) => {
              const expanded = open === o.id;
              return (
                <li key={o.id} className="overflow-hidden rounded-3xl border border-ink/10">
                  <button
                    onClick={() => setOpen(expanded ? null : o.id)}
                    aria-expanded={expanded}
                    className="flex w-full flex-wrap items-center gap-x-6 gap-y-2 px-6 py-5 text-left hover:bg-sand/40"
                  >
                    <span className="font-semibold">{o.id}</span>
                    <span className="text-sm text-ink/55">{formatDate(o.createdAt)}</span>
                    <OrderStatus order={o} />
                    <span className="ml-auto text-sm font-semibold">{format(o.total, o.currency)}</span>
                    <ChevronDown width={18} height={18} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  {expanded && (
                    <div className="space-y-6 border-t border-ink/10 px-6 py-6">
                      <OrderMeta order={o} />
                      <OrderLines order={o} />
                      <SummaryRows {...o} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
