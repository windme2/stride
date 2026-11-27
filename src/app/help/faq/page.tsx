import type { Metadata } from "next";
import { ChevronDown } from "@/components/ui/icons";
import Link from "next/link";
import { faqs } from "@/lib/content";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.help.faqTitle, description: t.help.faqDescription };

export default async function FaqPage() {
  return (
    <>
      <h1 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.9] uppercase">{t.help.faqTitle}</h1>
      <p className="mt-5 text-lg text-ink/65">
        {t.help.cantFind}{" "}
        <Link href="/help/contact" className="font-semibold text-ink underline underline-offset-4">
          {t.help.contactUs}
        </Link>
      </p>
      <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 leading-relaxed text-ink/70">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
