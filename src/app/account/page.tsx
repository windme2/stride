import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountView } from "@/components/account/account-view";
import { PageHeader, Skeleton } from "@/components/ui/bits";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.account.title, robots: { index: false } };

export default async function AccountPage() {
  return (
    <>
      <PageHeader eyebrow={t.account.eyebrow} title={t.account.title} />
      <div className="container-x pb-24">
        <Suspense fallback={<Skeleton />}>
          <AccountView />
        </Suspense>
      </div>
    </>
  );
}
