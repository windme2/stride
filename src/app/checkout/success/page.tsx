import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderConfirmation } from "@/components/checkout/order-details";
import { Skeleton } from "@/components/ui/bits";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.order.confirmed, robots: { index: false } };

export default function OrderSuccessPage() {
  return (
    <div className="container-x py-16 md:py-24">
      <Suspense fallback={<Skeleton />}>
        <OrderConfirmation />
      </Suspense>
    </div>
  );
}
