/** Formats an ISO date (YYYY-MM-DD or full ISO) as "Nov 18, 2026". */
export function formatDate(iso: string, withTime = false) {
  const date = iso.length === 10 ? new Date(`${iso}T00:00:00Z`) : new Date(iso);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : { timeZone: "UTC" }),
  });
}
