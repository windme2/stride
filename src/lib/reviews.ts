/**
 * Spread `count` reviews over 1–5 stars so the average matches `rating`
 * (a smooth exponential profile, solved by bisection). Deterministic.
 * Counts are rounded by largest remainder, so they always add up to `count`.
 */
export function distribution(rating: number, count: number): Record<number, number> {
  const weights = (l: number) => [1, 2, 3, 4, 5].map((k) => Math.exp(l * k));
  const meanFor = (l: number) => {
    const w = weights(l);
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
  const w = weights(lo);
  const sum = w.reduce((a, b) => a + b, 0);
  const exact = w.map((x) => (x / sum) * count);
  const counts = exact.map(Math.floor);
  let left = count - counts.reduce((a, b) => a + b, 0);
  const byRemainder = exact.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]);
  for (const [, i] of byRemainder) {
    if (left-- <= 0) break;
    counts[i] += 1;
  }
  return { 1: counts[0], 2: counts[1], 3: counts[2], 4: counts[3], 5: counts[4] };
}
