import { generateQuestions } from "@/lib/ai/questions";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { request } = (await req.json()) as { request?: string };
  if (!request?.trim()) return Response.json({ error: "Empty request" }, { status: 400 });

  return Response.json(await generateQuestions(request.trim().slice(0, 500)));
}
