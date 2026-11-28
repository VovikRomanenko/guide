const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Streams a JSON value as text in small chunks, like a model would —
 * so the progressive rendering can be seen without API keys.
 */
export function streamJsonSlowly(value: unknown, { chunk = 24, delayMs = 25, firstDelayMs = 1200 } = {}) {
  const text = JSON.stringify(value);
  const encoder = new TextEncoder();

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      await sleep(firstDelayMs);
      // If the client leaves mid-stream, the next enqueue throws and ends the loop;
      // the stream swallows that error, so nothing more is produced or logged.
      for (let i = 0; i < text.length; i += chunk) {
        controller.enqueue(encoder.encode(text.slice(i, i + chunk)));
        await sleep(delayMs);
      }
      controller.close();
    },
  });
}

export { sleep };
