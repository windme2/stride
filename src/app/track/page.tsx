import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderTracking } from "@/components/checkout/order-tracking";
import { PageHeader, Skeleton } from "@/components/ui/bits";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.tracking.title, robots: { index: false } };

export default function TrackPage() {
  return (
    <>
      <PageHeader eyebrow={t.tracking.eyebrow} title={t.tracking.title} />
      <div className="container-x pb-24">
        <Suspense fallback={<Skeleton />}>
          <OrderTracking />
        </Suspense>
      </div>
    </>
  );
}
