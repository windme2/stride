import type { ReactNode } from "react";

/**
 * Endless horizontal ticker on a compositor-driven CSS animation (two copies,
 * translateX 0 → -50%), so it keeps gliding even while React is busy.
 * Content must keep a constant width — see AnnouncementBar's price slot.
 */
export function Marquee({
  children,
  className = "",
  duration = 40,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds per loop. */
  duration?: number;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="animate-marquee flex w-max" style={{ animationDuration: `${duration}s` }}>
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
