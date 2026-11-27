"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { copy as t } from "@/lib/copy";

const topics = ["faq", "shipping", "returns", "size-guide", "contact", "privacy", "terms"] as const;

export function HelpNav() {
  const pathname = usePathname();
  return (
    <nav aria-label={t.help.topics}>
      <ul className="flex gap-1 overflow-x-auto pb-2 [scrollbar-width:none] lg:flex-col lg:overflow-visible">
        {topics.map((topic) => {
          const path = `/help/${topic}`;
          const active = pathname === path;
          return (
            <li key={topic} className="shrink-0">
              <Link
                href={path}
                aria-current={active ? "page" : undefined}
                className={`block rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active ? "bg-ink text-bone" : "text-ink/60 hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {t.help.links[topic]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
