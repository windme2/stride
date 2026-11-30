import { footerNav, site, socials } from "@/lib/site";
import { Instagram, Tiktok, Youtube } from "../ui/icons";
import Link from "next/link";
import { FooterWordmark, ResetDemoButton } from "./footer-client";
import { copy as t } from "@/lib/copy";

const socialIcons = { instagram: Instagram, tiktok: Tiktok, youtube: Youtube };

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-20 text-bone">
      <div className="container-x">
        <div className="grid gap-12 border-b border-bone/10 pb-16 md:grid-cols-12">
          {/* Phones: logo on top, then blurb left with socials + contact right on the same row.
              md+: one stacked column (logo, blurb, contact, socials). */}
          <div className="grid grid-cols-[1fr_auto] items-start gap-x-5 md:col-span-5 md:grid-cols-1">
            <p className="col-span-2 font-display text-4xl md:col-span-1">
              STRIDE<span className="text-ember">.</span>
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/60 md:mt-4">
              {t.meta.description} {t.footer.blurb}
            </p>
            <div className="mt-5 flex flex-col items-end gap-3 text-right md:mt-6 md:items-start md:gap-8 md:text-left">
              <div className="flex gap-1.5 md:order-2 md:gap-2">
                {socials.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.footer.social(s.label)}
                      className="grid size-10 place-items-center rounded-full border border-bone/15 transition-colors hover:bg-bone hover:text-ink md:size-11"
                    >
                      <Icon width={17} height={17} />
                    </a>
                  );
                })}
              </div>
              <address className="text-xs leading-relaxed text-bone/60 not-italic md:text-sm">
                {site.address}
                <br />
                <a href={`mailto:${site.email}`} className="hover:text-ember">
                  {site.email}
                </a>
              </address>
            </div>
          </div>
          {/* Link groups: three side-by-side columns from phones up, so the footer stays short. */}
          <div className="grid grid-cols-3 gap-x-4 gap-y-10 md:col-span-7 md:gap-x-8">
          {footerNav.map((c) => (
            <nav key={c.group} aria-label={t.footer.groups[c.group]} className="min-w-0">
              <p className="text-xs font-semibold tracking-[0.2em] text-bone/50 uppercase">{t.footer.groups[c.group]}</p>
              <ul className="mt-4 space-y-2.5 text-[13px] sm:mt-5 sm:space-y-3 sm:text-sm">
                {c.items.map((it) => (
                  <li key={it.key}>
                    <Link href={it.href} className="text-bone/80 transition-colors hover:text-ember">
                      {t.footer.links[it.key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-bone/50">
          <p>{t.footer.copyright}</p>
          <ResetDemoButton />
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
