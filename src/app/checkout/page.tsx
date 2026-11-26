import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { PageHeader } from "@/components/ui/bits";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.checkout.title, robots: { index: false } };

export default async function CheckoutPage() {
  return (
    <>
      <PageHeader eyebrow={t.checkout.eyebrow} title={t.checkout.title} />
      <div className="container-x pb-24">
        <CheckoutForm />
      </div>
    </>
  );
}
