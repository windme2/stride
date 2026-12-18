import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Browsers that support AVIF get it; the rest fall back to WebP.
  images: { formats: ["image/avif", "image/webp"] },
  // /help has no page of its own; send it to the FAQ before rendering.
  async redirects() {
    return [{ source: "/help", destination: "/help/faq", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
