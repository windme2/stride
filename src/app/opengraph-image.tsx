import { ogJpeg, ogSize } from "@/lib/og-image";

export const alt = "STRIDE sneakers";
export const size = ogSize;
export const contentType = "image/jpeg";

export default function Image() {
  return ogJpeg("/images/hero-street.webp");
}
