import type { Metadata, Viewport } from "next";
import { Anton, Manrope } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Providers } from "@/components/layout/providers";
import { copy as t } from "@/lib/copy";
import { site } from "@/lib/site";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `STRIDE | ${t.meta.tagline}`, template: "%s · STRIDE" },
  description: t.meta.description,
  robots: { index: false, follow: false },
  // Share images come from opengraph-image.tsx files, as JPEG: chat apps such as LINE don't preview WebP.
  openGraph: { type: "website", siteName: "STRIDE" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f4f2ee" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${anton.variable} ${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bone focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.common.skip}
        </a>
        <Providers>
          <AnnouncementBar />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
