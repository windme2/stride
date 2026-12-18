import type { Metadata } from "next";
import { ArticleCard } from "@/components/home/editorial";
import { PageHeader } from "@/components/ui/bits";
import { articles } from "@/lib/content";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.nav.journal, description: t.journal.description };

export default async function JournalPage() {
  return (
    <>
      <PageHeader eyebrow={t.journal.eyebrow} title={t.journal.title}>
        <p className="mt-5 max-w-lg text-ink/65">{t.journal.description}</p>
      </PageHeader>
      <div className="container-x grid gap-x-8 gap-y-14 pb-24 md:grid-cols-3">
        {articles.map((a, i) => (
          <ArticleCard
            key={a.slug}
            article={a}
            minRead={t.common.minRead(a.readMinutes)}
            delay={0.08 * i}
            eager={i < 3} // the first row of three is above the fold
          />
        ))}
      </div>
    </>
  );
}
