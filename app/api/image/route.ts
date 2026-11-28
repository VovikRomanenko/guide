import { generateIllustration } from "@/lib/ai/image";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { prompt, alt } = (await req.json()) as { prompt?: string; alt?: string };
  if (!prompt) return Response.json({ error: "Empty prompt" }, { status: 400 });

  try {
    return Response.json({ src: await generateIllustration(prompt, alt ?? "", req.signal) });
  } catch (err) {
    if (req.signal.aborted) return new Response(null, { status: 499 }); // the client cancelled — not an error
    console.error("image failed", err);
    return Response.json({ error: "Image generation failed" }, { status: 502 });
  }
}
