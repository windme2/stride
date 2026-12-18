import { notFound } from "next/navigation";
import { articles, getArticle } from "@/lib/content";
import { ogJpeg, ogSize } from "@/lib/og-image";

export const alt = "STRIDE Journal";
export const size = ogSize;
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return ogJpeg(a.image);
}
