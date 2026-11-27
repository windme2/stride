import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShippingText } from "@/components/ui/money-text";
import { getHelpPage, helpPages } from "@/lib/content";

export function generateStaticParams() {
  return helpPages.map((p) => ({ topic: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/help/[topic]">): Promise<Metadata> {
  const page = getHelpPage((await params).topic);
  return page ? { title: page.title, description: page.intro.replace(/\s*\{\w+\}/g, "") } : {};
}

export default async function HelpTopicPage({ params }: PageProps<"/help/[topic]">) {
  const page = getHelpPage((await params).topic);
  if (!page) notFound();

  return (
    <>
      <h1 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.9] uppercase">{page.title}</h1>
      <p className="mt-5 text-lg text-ink/65">
        <ShippingText text={page.intro} />
      </p>
      <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
        {page.sections.map((s) => (
          <section key={s.heading} className="grid gap-2 py-7 md:grid-cols-[200px_1fr] md:gap-8">
            <h2 className="font-semibold">{s.heading}</h2>
            <p className="leading-relaxed text-ink/70">
              <ShippingText text={s.body} />
            </p>
          </section>
        ))}
      </div>
    </>
  );
}
