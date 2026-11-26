"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { formatDate } from "@/lib/format";
import { type Order, useHydrated, useStore } from "@/lib/store";
import { SummaryRows } from "../cart/cart-parts";
import { EmptyState, Skeleton } from "../ui/bits";
import { Check, Package } from "../ui/icons";
import Link from "next/link";
import { buttonClass } from "../ui/styles";
import { copy as t } from "@/lib/copy";
import { useCurrency } from "@/lib/currency";

export function OrderLines({ order }: { order: Order }) {
  const { format } = useCurrency();
  return (
    <ul className="divide-y divide-ink/10">
      {order.lines.map((l) => (
        <li key={l.key} className="flex items-center gap-4 py-4">
          <Link href={`/products/${l.slug}`} className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-sand">
            <Image src={l.image} alt="" fill sizes="64px" className="object-cover" />
          </Link>
          <span className="min-w-0 flex-1 text-sm">
            <span className="block truncate font-semibold">{l.name}</span>
            <span className="text-ink/55">
              {l.color} · US {l.size} · {t.order.qty} {l.qty}
            </span>
          </span>
          <span className="text-sm font-semibold">{format(l.price * l.qty, order.currency)}</span>
        </li>
      ))}
    </ul>
  );
}

export function OrderMeta({ order }: { order: Order }) {
  const a = order.address;
  const standard = order.delivery === "standard";
  return (
    <dl className="grid gap-6 text-sm sm:grid-cols-3">
      <div>
        <dt className="eyebrow mb-2">{t.order.shipTo}</dt>
        <dd className="leading-relaxed">
          {a.firstName} {a.lastName}
          <br />
          {a.line1}
          {a.line2 && (
            <>
              <br />
              {a.line2}
            </>
          )}
          <br />
          {a.city} {a.postcode}, {a.country}
        </dd>
      </div>
      <div>
        <dt className="eyebrow mb-2">{t.order.delivery}</dt>
        <dd>
          {standard ? t.checkout.standard : t.checkout.express} ·{" "}
          {standard ? t.checkout.standardDetail : t.checkout.expressDetail}
        </dd>
      </div>
      <div>
        <dt className="eyebrow mb-2">{t.order.payment}</dt>
        <dd>{order.paymentLabel}</dd>
      </div>
    </dl>
  );
}

/** Fake but stable "QR" for the PromptPay demo — a pattern seeded by order id. */
function qrCells(seed: string) {
  let h = [...seed].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const cells: number[] = [];
  for (let i = 0; i < 21 * 21; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    cells.push((h >> 16) & 1);
  }
  return cells;
}

function DemoQR({ seed, label }: { seed: string; label: string }) {
  const cells = qrCells(seed);
  const finder = (x: number, y: number) =>
    [
      [0, 0],
      [14, 0],
      [0, 14],
    ].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  return (
    <svg viewBox="0 0 21 21" className="size-40 rounded-xl bg-white p-2" role="img" aria-label={label}>
      {cells.map((on, i) => {
        const x = i % 21;
        const y = Math.floor(i / 21);
        if (finder(x, y)) return null;
        return on ? <rect key={i} x={x} y={y} width="1" height="1" /> : null;
      })}
      {[
        [0, 0],
        [14, 0],
        [0, 14],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="white" />
          <rect x={x + 2} y={y + 2} width="3" height="3" />
        </g>
      ))}
    </svg>
  );
}

export function OrderConfirmation() {
  const { format } = useCurrency();
  const hydrated = useHydrated();
  const id = useSearchParams().get("order");
  const order = useStore((s) => s.orders.find((o) => o.id === id));

  if (!hydrated) return <Skeleton />;

  if (!order) {
    return (
      <EmptyState title={t.order.notFound} body={t.order.notFoundBody} action={{ label: t.order.goAccount, href: "/account" }} />
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-ember text-bone">
          <Check width={30} height={30} />
        </span>
        <p className="eyebrow mt-6">{t.order.number(order.id)}</p>
        <h1 className="font-display mt-3 text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.9] uppercase">
          {t.order.thanks(order.address.firstName)}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink/65">
          {t.order.sentTo(order.email, formatDate(order.createdAt, true))}
        </p>
      </div>

      {order.payment === "promptpay" && (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-[2rem] bg-sand/60 p-8 text-center sm:flex-row sm:text-left">
          <DemoQR seed={order.id} label={t.order.qrLabel} />
          <div>
            <p className="font-semibold">{t.order.scanToPay(format(order.total, order.currency))}</p>
            <p className="mt-1 text-sm text-ink/60">
              {t.order.scanNote}
            </p>
          </div>
        </div>
      )}

      <div className="mt-10 space-y-8 rounded-[2rem] border border-ink/10 p-6 md:p-8">
        <div className="flex items-center gap-3 text-sm">
          <Package className="text-ember" />
          <span>
            <b>{t.order.processing}</b> — {t.order.processingNote}
          </span>
        </div>
        <OrderMeta order={order} />
        <OrderLines order={order} />
        <SummaryRows {...order} />
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className={buttonClass.primary}>
          {t.order.continue}
        </Link>
        <Link href={`/track?order=${order.id}`} className={buttonClass.secondary}>
          {t.tracking.track}
        </Link>
        <Link href="/account" className={buttonClass.secondary}>
          {t.order.viewOrders}
        </Link>
      </div>
    </div>
  );
}
