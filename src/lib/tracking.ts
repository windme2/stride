/**
 * Simulated shipment progress. Real orders take days; the demo compresses the
 * journey into a few minutes so the timeline visibly moves while presenting.
 */
const STEP_OFFSETS_S = [0, 20, 60, 120, 180];

export function trackingState(createdAt: string, now: number) {
  const elapsed = Math.max(0, (now - new Date(createdAt).getTime()) / 1000);
  let step = 0;
  for (let i = 0; i < STEP_OFFSETS_S.length; i++) if (elapsed >= STEP_OFFSETS_S[i]) step = i;
  const last = STEP_OFFSETS_S.length - 1;
  const progress = step === last ? 1 : (step + Math.min(1, (elapsed - STEP_OFFSETS_S[step]) / (STEP_OFFSETS_S[step + 1] - STEP_OFFSETS_S[step]))) / last;
  return {
    step,
    delivered: step === last,
    progress,
    stepTimes: STEP_OFFSETS_S.map((s) => new Date(new Date(createdAt).getTime() + s * 1000).toISOString()),
  };
}

/** Stable, fake courier tracking number derived from the order id. */
export const trackingNumber = (orderId: string) =>
  `TH${[...orderId].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 1e10, 7).toString().padStart(10, "0")}`;
