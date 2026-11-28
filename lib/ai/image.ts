import "server-only";
import { generateImage } from "ai";
import { isMock } from "./config";
import { imageModel } from "./registry";
import { mockImage } from "./mock/image";
import { optimizeImage } from "./optimizeImage";

const STYLE = "Clean flat instructional illustration, soft warm palette, clear shapes, no text or labels.";

/** Returns a data: URL ready for <img src>. */
export async function generateIllustration(prompt: string, alt: string, signal?: AbortSignal): Promise<string> {
  if (isMock("image")) return mockImage(alt);

  const { image } = await generateImage({
    model: imageModel(),
    prompt: `${prompt}\n\n${STYLE}`,
    aspectRatio: "3:2",
    abortSignal: signal,
  });
  return optimizeImage(image.base64, image.mediaType);
}
