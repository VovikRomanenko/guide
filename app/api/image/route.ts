import { z } from "zod";
import { generateIllustration } from "@/lib/ai/image";
import { MAX_IMAGE_ALT_LENGTH, MAX_IMAGE_PROMPT_LENGTH } from "@/lib/limits";

export const maxDuration = 60;

// Anyone can call the route directly, and every call is a paid image.
const BodySchema = z.object({
  prompt: z.string().trim().min(1).max(MAX_IMAGE_PROMPT_LENGTH),
  alt: z.string().max(MAX_IMAGE_ALT_LENGTH).optional(),
});

export async function POST(req: Request) {
  const body = BodySchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Invalid image request" }, { status: 400 });
  const { prompt, alt } = body.data;

  try {
    return Response.json({ src: await generateIllustration(prompt, alt ?? "", req.signal) });
  } catch (err) {
    if (req.signal.aborted) return new Response(null, { status: 499 }); // the client cancelled — not an error
    console.error("image failed", err);
    return Response.json({ error: "Image generation failed" }, { status: 502 });
  }
}
