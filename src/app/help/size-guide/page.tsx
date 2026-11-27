import type { Metadata } from "next";
import { sizeChart } from "@/lib/content";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.help.sizeTitle, description: t.help.sizeDescription };

export default async function SizeGuidePage() {
  return (
    <>
      <h1 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.9] uppercase">{t.help.sizeTitle}</h1>
      <p className="mt-5 text-lg text-ink/65">{t.help.sizeIntro}</p>
      <div className="mt-10 overflow-x-auto rounded-3xl border border-ink/10">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{t.help.sizeCaption}</caption>
          <thead className="bg-ink text-bone">
            <tr>
              {["US", "UK", "EU", t.help.footLength].map((h) => (
                <th key={h} scope="col" className="px-5 py-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {sizeChart.map((r) => (
              <tr key={r.us} className="even:bg-sand/40">
                <th scope="row" className="px-5 py-3.5 font-semibold">{r.us}</th>
                <td className="px-5 py-3.5">{r.uk}</td>
                <td className="px-5 py-3.5">{r.eu}</td>
                <td className="px-5 py-3.5">{r.cm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {t.help.sizeTips.map(([title, body]) => (
          <li key={title} className="rounded-3xl bg-sand/60 p-6">
            <p className="font-semibold">{title}</p>
            <p className="mt-1 text-sm text-ink/65">{body}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
