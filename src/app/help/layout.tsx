import { HelpNav } from "@/components/help/help-nav";
import { copy as t } from "@/lib/copy";

export default async function HelpLayout({ children }: LayoutProps<"/help">) {
  return (
    <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-10 pt-10 pb-24 md:pt-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
      <aside>
        <p className="eyebrow mb-4 hidden lg:block">{t.help.centre}</p>
        <div className="lg:sticky lg:top-28">
          <HelpNav />
        </div>
      </aside>
      <div className="min-w-0 max-w-3xl">{children}</div>
    </div>
  );
}
