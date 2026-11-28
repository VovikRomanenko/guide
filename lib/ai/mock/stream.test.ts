import { describe, expect, it, vi } from "vitest";
import { streamJsonSlowly } from "./stream";

const FAST = { firstDelayMs: 0, delayMs: 0, chunk: 5 };
const VALUE = { title: "How to change a tire", blocks: [{ type: "prose", md: "## Why\nBecause." }] };

describe("streamJsonSlowly", () => {
  it("streams the whole value as JSON text, in small chunks", async () => {
    const chunks: string[] = [];
    const decoder = new TextDecoder();
    const reader = streamJsonSlowly(VALUE, FAST).getReader();
    for (let r = await reader.read(); !r.done; r = await reader.read()) chunks.push(decoder.decode(r.value));

    expect(chunks.length).toBeGreaterThan(5);
    expect(chunks.every((c) => c.length <= 5)).toBe(true);
    expect(JSON.parse(chunks.join(""))).toEqual(VALUE);
  });

  it("stops producing chunks when the client goes away mid-stream", async () => {
    // Each chunk is encoded right before it is written — counting encodes counts chunks produced.
    const encode = vi.spyOn(TextEncoder.prototype, "encode");
    const reader = streamJsonSlowly(VALUE, { ...FAST, delayMs: 5 }).getReader();
    await reader.read();
    await reader.cancel();
    const atCancel = encode.mock.calls.length;

    await new Promise((r) => setTimeout(r, 100)); // long enough to stream everything
    expect(encode.mock.calls.length).toBeLessThanOrEqual(atCancel + 1); // at most the chunk in flight
    encode.mockRestore();
  });
});
