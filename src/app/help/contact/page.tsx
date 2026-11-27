import type { Metadata } from "next";
import { ContactForm } from "@/components/help/contact-form";
import { Mail } from "@/components/ui/icons";
import { site } from "@/lib/site";
import { copy as t } from "@/lib/copy";

export const metadata: Metadata = { title: t.help.contactTitle, description: t.help.contactDescription };

export default async function ContactPage() {
  return (
    <>
      <h1 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.9] uppercase">{t.help.contactTitle}</h1>
      <p className="mt-5 text-lg text-ink/65">{t.help.contactIntro}</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <a href={`mailto:${site.email}`} className="rounded-3xl bg-sand/60 p-6 transition-colors hover:bg-sand">
          <Mail className="text-ember" />
          <p className="mt-3 font-semibold">{t.common.email}</p>
          <p className="text-sm text-ink/65">{site.email}</p>
        </a>
        <div className="rounded-3xl bg-sand/60 p-6">
          <p className="font-semibold">{t.help.phone}</p>
          <p className="text-sm text-ink/65">{site.phone}</p>
          <p className="mt-1 text-xs text-ink/50">{t.help.phoneHours}</p>
        </div>
        <div className="rounded-3xl bg-sand/60 p-6">
          <p className="font-semibold">{t.help.store}</p>
          <p className="text-sm text-ink/65">{site.address}</p>
        </div>
      </div>
      <h2 className="font-display mt-16 text-3xl uppercase">{t.help.sendMessage}</h2>
      <div className="mt-6">
        <ContactForm />
      </div>
    </>
  );
}
