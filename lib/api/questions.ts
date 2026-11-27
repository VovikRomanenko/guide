import type { Questions } from "@/lib/schemas";

export async function fetchQuestions(request: string, signal?: AbortSignal): Promise<Questions> {
  const res = await fetch("/api/questions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ request }),
    signal,
  });
  if (!res.ok) throw new Error(`questions: ${res.status}`);
  return res.json();
}
