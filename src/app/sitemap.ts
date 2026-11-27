import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { articles, helpPages } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/shop",
    "/about",
    "/journal",
    "/help/faq",
    "/help/size-guide",
    "/help/contact",
    ...helpPages.map((p) => `/help/${p.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...articles.map((a) => `/journal/${a.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
