export async function fetchImage(prompt: string, alt: string, signal?: AbortSignal): Promise<string> {
  const res = await fetch("/api/image", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ prompt, alt }),
    signal,
  });
  if (!res.ok) throw new Error(`image: ${res.status}`);
  const { src } = (await res.json()) as { src: string };
  return src;
}
