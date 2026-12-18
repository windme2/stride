import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import sharp from "sharp";

export const ogSize = { width: 1200, height: 630 };

/**
 * A photo from /public as a 1200x630 JPEG for link previews.
 * The site's photos are WebP, which some chat apps (LINE among them) won't show in a preview.
 */
export async function ogJpeg(publicPath: string) {
  return new Response(await jpegOf(publicPath), { headers: { "Content-Type": "image/jpeg" } });
}

// Cached so the file read doesn't stop the image being prerendered at build time.
// The photos only change with a deploy, so there is nothing to revalidate.
async function jpegOf(publicPath: string) {
  "use cache";
  cacheLife("max");
  const photo = await readFile(join(process.cwd(), "public", publicPath));
  const jpeg = await sharp(photo)
    .resize(ogSize.width, ogSize.height, { fit: "cover" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Uint8Array(jpeg);
}
