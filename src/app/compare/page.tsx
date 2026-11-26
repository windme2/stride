import type { Metadata } from "next";
import { CompareView } from "@/components/compare/compare-view";
import { PageHeader } from "@/components/ui/bits";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.compare.pageTitle, robots: { index: false } };

export default function ComparePage() {
  return (
    <>
      <PageHeader eyebrow={t.compare.eyebrow} title={t.compare.pageTitle} />
      <div className="container-x pb-24">
        <CompareView />
      </div>
    </>
  );
}
