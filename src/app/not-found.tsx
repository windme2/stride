import Link from "next/link";
import { buttonClass } from "@/components/ui/styles";
import { copy as t } from "@/lib/copy";

export default async function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="font-display text-[clamp(7rem,22vw,16rem)] leading-none text-outline">404</p>
        <h1 className="font-display mt-2 text-4xl uppercase md:text-5xl">{t.notFound.title}</h1>
        <p className="mx-auto mt-4 max-w-sm text-ink/60">{t.notFound.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className={buttonClass.primary}>{t.notFound.shop}</Link>
          <Link href="/" className={buttonClass.secondary}>{t.notFound.home}</Link>
        </div>
      </div>
    </section>
  );
}
