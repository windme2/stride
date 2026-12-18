import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/catalog";
import { ogJpeg, ogSize } from "@/lib/og-image";

export const alt = "STRIDE sneaker";
export const size = ogSize;
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return ogJpeg(p.image);
}
