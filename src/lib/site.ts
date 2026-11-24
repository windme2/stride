import type { Copy } from "./copy";

export const site = {
  name: "Stride",
  /** Public address for link previews, sitemap and structured data. Falls back to the Vercel project URL. */
  url:
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "hello@stride.co",
  phone: "+66 2 000 0000",
  address: "Bangna, Bangkok",
};

export const mainNav: { key: keyof Copy["nav"]; href: string }[] = [
  { key: "shopAll", href: "/shop" },
  { key: "newIn", href: "/shop?tag=new" },
  { key: "running", href: "/shop?category=running" },
  { key: "basketball", href: "/shop?category=basketball" },
  { key: "sale", href: "/shop?tag=sale" },
  { key: "drops", href: "/products/ghost-grey-024" },
  { key: "journal", href: "/journal" },
];

type FooterKey = keyof Copy["footer"]["links"];
export const footerNav: { group: keyof Copy["footer"]["groups"]; items: { key: FooterKey; href: string }[] }[] = [
  {
    group: "shop",
    items: [
      { key: "newArrivals", href: "/shop?tag=new" },
      { key: "bestSellers", href: "/shop?tag=bestseller" },
      { key: "limited", href: "/shop?tag=limited" },
      { key: "sale", href: "/shop?tag=sale" },
      { key: "wishlist", href: "/wishlist" },
    ],
  },
  {
    group: "help",
    items: [
      { key: "faq", href: "/help/faq" },
      { key: "shipping", href: "/help/shipping" },
      { key: "returns", href: "/help/returns" },
      { key: "sizeGuide", href: "/help/size-guide" },
      { key: "contact", href: "/help/contact" },
      { key: "track", href: "/track" },
    ],
  },
  {
    group: "company",
    items: [
      { key: "about", href: "/about" },
      { key: "journal", href: "/journal" },
      { key: "account", href: "/account" },
      { key: "privacy", href: "/help/privacy" },
      { key: "terms", href: "/help/terms" },
    ],
  },
];

export const socials = [
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "TikTok", href: "https://tiktok.com", icon: "tiktok" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
] as const;
