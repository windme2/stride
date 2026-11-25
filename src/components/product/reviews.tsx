"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { copy as t } from "@/lib/copy";
import { formatDate } from "@/lib/format";
import { actions, useStore, type UserReview } from "@/lib/store";
import { toast } from "@/lib/ui-store";
import { Stars } from "../ui/bits";
import { Field } from "../ui/field";
import { Pencil } from "../ui/icons";
import { StarInput } from "../ui/star-input";
import { buttonClass } from "../ui/styles";

type SeedReview = { name: string; rating: number; title: string; body: string };
type ShownReview = SeedReview & { id: string; mine?: boolean; date?: string };

const STARS = [5, 4, 3, 2, 1] as const;

/**
 * Spread `count` reviews over 1–5 stars so the average matches `rating`
 * (a smooth exponential profile, solved by bisection). Deterministic.
 */
function distribution(rating: number, count: number) {
  const meanFor = (l: number) => {
    const w = [1, 2, 3, 4, 5].map((k) => Math.exp(l * k));
    const sum = w.reduce((a, b) => a + b, 0);
    return w.reduce((a, b, i) => a + b * (i + 1), 0) / sum;
  };
  let lo = -10;
  let hi = 10;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (meanFor(mid) < rating) lo = mid;
    else hi = mid;
  }
  const w = [1, 2, 3, 4, 5].map((k) => Math.exp(lo * k));
  const sum = w.reduce((a, b) => a + b, 0);
  const counts = w.map((x) => Math.round((x / sum) * count));
  return { 1: counts[0], 2: counts[1], 3: counts[2], 4: counts[3], 5: counts[4] } as Record<number, number>;
}

export function ReviewsSection({
  slug,
  rating,
  reviewCount,
  seed,
}: {
  slug: string;
  rating: number;
  reviewCount: number;
  seed: SeedReview[];
}) {
  const mine = useStore((s) => s.reviews[slug]) as UserReview[] | undefined;
  const [filter, setFilter] = useState<number | null>(null);
  const [writing, setWriting] = useState(false);

  const own = mine ?? [];
  const dist = distribution(rating, reviewCount);
  for (const r of own) dist[r.rating] += 1;
  const total = reviewCount + own.length;
  const average = total === 0 ? 0 : (rating * reviewCount + own.reduce((n, r) => n + r.rating, 0)) / total;

  const all: ShownReview[] = [
    ...own.map((r) => ({ ...r, mine: true, date: r.createdAt })),
    ...seed.map((r, i) => ({ ...r, id: `seed-${i}` })),
  ];
  const shown = filter ? all.filter((r) => r.rating === filter) : all;

  return (
    <section id="reviews" className="mt-24 scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl uppercase md:text-5xl">{t.reviewsUi.title}</h2>
        <button onClick={() => setWriting((w) => !w)} className={buttonClass.secondary + " py-3"}>
          <Pencil width={16} height={16} /> {writing ? t.reviewsUi.cancel : t.reviewsUi.write}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {writing && (
          <ReviewForm
            slug={slug}
            onDone={() => {
              setWriting(false);
              setFilter(null);
            }}
          />
        )}
      </AnimatePresence>

      <div className="mt-8 grid gap-10 lg:grid-cols-[320px_1fr]">
        {/* Summary + clickable distribution */}
        <div>
          {total > 0 ? (
            <>
              <p className="font-display text-6xl">{average.toFixed(1)}</p>
              <Stars rating={average} size={18} />
              <p className="mt-2 text-sm text-ink/55">{t.reviewsUi.basedOn(total)}</p>
              <ul className="mt-6 space-y-2">
                {STARS.map((n) => {
                  const pct = total ? (dist[n] / total) * 100 : 0;
                  const active = filter === n;
                  return (
                    <li key={n}>
                      <button
                        onClick={() => setFilter(active ? null : n)}
                        aria-pressed={active}
                        className={`flex w-full items-center gap-3 rounded-lg px-1 py-1 text-sm transition-colors ${
                          active ? "bg-ink/5 font-semibold" : "hover:bg-ink/5"
                        }`}
                      >
                        <span className="w-12 text-left">{t.reviewsUi.stars(n)}</span>
                        <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink/10">
                          <motion.span
                            className="block h-full rounded-full bg-ember"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </span>
                        <span className="w-10 text-right text-ink/55 tabular-nums">{dist[n]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="text-ink/60">{t.reviewsUi.first}</p>
          )}
        </div>

        <div>
          <div role="group" aria-label={t.reviewsUi.filterLabel} className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap">
            {[null, ...STARS].map((n) => (
              <button
                key={n ?? "all"}
                onClick={() => setFilter(n)}
                aria-pressed={filter === n}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === n ? "bg-ink text-bone" : "border border-ink/15 text-ink/60 hover:border-ink hover:text-ink"
                }`}
              >
                {n === null ? t.reviewsUi.all : `${n} ★`}
              </button>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className="mt-8 rounded-3xl border border-dashed border-ink/15 p-8 text-center text-ink/60">
              {filter ? t.reviewsUi.none(filter) : t.reviewsUi.first}
            </p>
          ) : (
            <motion.ul layout className="mt-6 grid gap-4 md:grid-cols-2">
              <AnimatePresence mode="popLayout" initial={false}>
                {shown.map((r) => (
                  <motion.li
                    layout
                    key={r.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    className={`rounded-3xl p-6 ${r.mine ? "border border-ember/30 bg-ember/5" : "bg-sand/60"}`}
                  >
                    <Stars rating={r.rating} />
                    {r.title && <p className="mt-3 font-semibold">{r.title}</p>}
                    <blockquote className="mt-2 text-sm leading-relaxed text-ink/70">{r.body}</blockquote>
                    <p className="mt-4 text-xs text-ink/50">
                      {r.name} · {r.mine ? t.reviewsUi.you : t.product.verifiedBuyer}
                      {r.date && ` · ${formatDate(r.date)}`}
                    </p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>
    </section>
  );
}

function ReviewForm({ slug, onDone }: { slug: string; onDone: () => void }) {
  const account = useStore((s) => s.account);
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState<{ rating?: string; body?: string }>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!rating) err.rating = t.reviewsUi.ratingRequired;
    if (body.trim().length < 10) err.body = t.reviewsUi.bodyShort;
    setErrors(err);
    if (Object.keys(err).length) return;
    actions.addReview(slug, {
      rating,
      title: title.trim(),
      body: body.trim(),
      name: name.trim() || account?.name || "Stride shopper",
    });
    toast(t.reviewsUi.thanks);
    onDone();
  };

  return (
    <motion.form
      onSubmit={submit}
      noValidate
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="mt-6 grid gap-4 rounded-[2rem] border border-ink/10 p-6 md:grid-cols-2 md:p-8">
        <div className="md:col-span-2">
          <p className="mb-2 text-xs font-semibold text-ink/70">{t.reviewsUi.yourRating}</p>
          <StarInput value={rating} onChange={(n) => { setRating(n); setErrors((x) => ({ ...x, rating: undefined })); }} />
          {errors.rating && <p className="mt-1.5 text-xs font-medium text-ember">{errors.rating}</p>}
        </div>
        <Field label={t.reviewsUi.titleLabel} name="review-title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Field label={t.reviewsUi.nameLabel} name="review-name" value={name} placeholder={account?.name} onChange={(e) => setName(e.target.value)} />
        <div className="md:col-span-2">
          <label htmlFor="review-body" className="mb-1.5 block text-xs font-semibold text-ink/70">
            {t.reviewsUi.bodyLabel}
          </label>
          <textarea
            id="review-body"
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            aria-invalid={errors.body ? true : undefined}
            className="w-full rounded-2xl border border-ink/15 bg-white/70 px-4 py-3.5 text-sm outline-none focus:border-ink aria-[invalid=true]:border-ember"
          />
          {errors.body && <p className="mt-1.5 text-xs font-medium text-ember">{errors.body}</p>}
        </div>
        <div className="md:col-span-2">
          <button className={buttonClass.primary}>{t.reviewsUi.submit}</button>
        </div>
      </div>
    </motion.form>
  );
}
