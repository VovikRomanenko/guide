import "server-only";
import sharp from "sharp";

/** WebP quality: 90 looks the same as 100 on flat illustrations at ~40% of the size (~47 KB vs 118 KB). */
const WEBP_QUALITY = 90;

/**
 * Generated PNG (~1 MB) → WebP (~50 KB) before it goes to the browser and IndexedDB.
 * If compression fails, the original is returned: a heavy picture beats no picture.
 */
export async function optimizeImage(base64: string, mediaType: string): Promise<string> {
  try {
    const webp = await sharp(Buffer.from(base64, "base64")).webp({ quality: WEBP_QUALITY }).toBuffer();
    return `data:image/webp;base64,${webp.toString("base64")}`;
  } catch (err) {
    console.error("image optimize failed, sending original", err);
    return `data:${mediaType};base64,${base64}`;
  }
}
