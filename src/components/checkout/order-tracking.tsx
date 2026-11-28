"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { copy as t } from "@/lib/copy";
import { formatDate } from "@/lib/format";
import { useHydrated, useStore, type Order } from "@/lib/store";
import { trackingNumber, trackingState } from "@/lib/tracking";
import { useNow } from "@/lib/use-now";
import { SummaryRows } from "../cart/cart-parts";
import { Skeleton } from "../ui/bits";
import { Check, Package, Truck } from "../ui/icons";
import { buttonClass } from "../ui/styles";
import { OrderLines, OrderMeta } from "./order-details";

/** Small status pill — reused by the account order list. */
export function OrderStatus({ order }: { order: Order }) {
  const now = useNow();
  if (!now) return null;
  const { step, delivered } = trackingState(order.createdAt, now);
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        delivered ? "bg-emerald-600/10 text-emerald-700" : "bg-ember/10 text-ember"
      }`}
    >
      {t.tracking.steps[step]}
    </span>
  );
}

export function OrderTracking() {
  const hydrated = useHydrated();
  const router = useRouter();
  const id = useSearchParams().get("order");
  const orders = useStore((s) => s.orders);
  const order = orders.find((o) => o.id === id);
  const [query, setQuery] = useState("");
  const [missing, setMissing] = useState(false);

  if (!hydrated) return <Skeleton />;

  const lookup = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim().toUpperCase();
    if (orders.some((o) => o.id === q)) {
      setMissing(false);
      router.push(`/track?order=${q}`);
    } else setMissing(true);
  };

  if (order) return <Timeline order={order} />;

  return (
    <div className="mx-auto max-w-xl">
      <form onSubmit={lookup} className="rounded-[2rem] border border-ink/10 p-6 md:p-8">
        <label htmlFor="track-id" className="mb-1.5 block text-xs font-semibold text-ink/70">
          {t.tracking.lookup}
        </label>
        <div className="flex gap-2">
          <input
            id="track-id"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setMissing(false);
            }}
            placeholder="STR-XXXXXXXX"
            aria-invalid={missing || undefined}
            aria-describedby="track-hint"
            className="w-full min-w-0 flex-1 rounded-full border border-ink/15 bg-white/70 px-5 py-3.5 text-sm uppercase outline-none placeholder:normal-case focus:border-ink aria-[invalid=true]:border-ember"
          />
          <button className={buttonClass.primary + " py-3.5"}>{t.tracking.find}</button>
        </div>
        <p id="track-hint" className={`mt-2 text-xs ${missing ? "font-medium text-ember" : "text-ink/45"}`}>
          {missing ? t.tracking.notFound : t.tracking.lookupHint}
        </p>
      </form>

      {orders.length > 0 && (
        <div className="mt-10">
          <p className="eyebrow mb-3">{t.tracking.recent}</p>
          <ul className="divide-y divide-ink/10 rounded-3xl border border-ink/10">
            {orders.slice(0, 5).map((o) => (
              <li key={o.id}>
                <Link href={`/track?order=${o.id}`} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-sand/40">
                  <span>
                    <span className="block font-semibold">{o.id}</span>
                    <span className="text-xs text-ink/50">{formatDate(o.createdAt)}</span>
                  </span>
                  <OrderStatus order={o} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Timeline({ order }: { order: Order }) {
  const now = useNow();
  const { step, progress, stepTimes, delivered } = trackingState(order.createdAt, now || Date.parse(order.createdAt));
  const eta = new Date(new Date(order.createdAt).getTime() + (order.delivery === "express" ? 1 : 3) * 86_400_000);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{order.id}</p>
          <h2 className="font-display mt-2 text-4xl uppercase md:text-5xl">{t.tracking.steps[step]}</h2>
          <p className="mt-2 text-ink/60">{t.tracking.stepNotes[step]}</p>
        </div>
        <dl className="text-right text-sm">
          <dt className="text-ink/50">{delivered ? t.tracking.delivered : t.tracking.estimated}</dt>
          <dd className="font-semibold">{delivered ? formatDate(stepTimes[4], true) : formatDate(eta.toISOString())}</dd>
          <dt className="mt-2 text-ink/50">{t.tracking.trackingNumber}</dt>
          <dd className="font-mono text-xs font-semibold">{trackingNumber(order.id)}</dd>
        </dl>
      </div>

      {/* Progress rail */}
      <div className="relative mt-10">
        {/* Circles sit at the centre of five equal columns → the rail runs 10%–90%. */}
        <div className="absolute top-5 right-[10%] left-[10%] h-1 rounded-full bg-ink/10" />
        <motion.div
          className="absolute top-5 left-[10%] h-1 w-[80%] origin-left rounded-full bg-ember"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <ol className="relative grid grid-cols-5">
          {t.tracking.steps.map((label, i) => {
            const done = i < step || delivered;
            const current = i === step && !delivered;
            return (
              <li key={label} className="flex flex-col items-center text-center">
                <span
                  className={`grid size-11 place-items-center rounded-full border-2 transition-colors duration-500 ${
                    done ? "border-ember bg-ember text-bone" : current ? "border-ember bg-bone text-ember" : "border-ink/15 bg-bone text-ink/30"
                  }`}
                >
                  {done ? <Check width={18} height={18} /> : i >= 2 ? <Truck width={18} height={18} /> : <Package width={18} height={18} />}
                </span>
                <span className={`mt-3 text-xs font-semibold sm:text-sm ${i <= step ? "" : "text-ink/40"}`}>{label}</span>
                <span className="mt-0.5 text-[11px] text-ink/45">{i <= step ? formatDate(stepTimes[i], true).split(", ").pop() : ""}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-12 space-y-8 rounded-[2rem] border border-ink/10 p-6 md:p-8">
        <OrderMeta order={order} />
        <OrderLines order={order} />
        <SummaryRows {...order} />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/track" className={buttonClass.secondary}>
          {t.tracking.back}
        </Link>
        <Link href="/shop" className={buttonClass.primary}>
          {t.order.continue}
        </Link>
      </div>
    </div>
  );
}
