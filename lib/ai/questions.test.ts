import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Questions } from "@/lib/schemas";

// A real (non-mock) model, without network: only generateText is replaced.
vi.mock("./config", async (orig) => ({ ...(await orig<typeof import("./config")>()), isMock: () => false }));
vi.mock("./registry", () => ({ textModel: () => ({}) }));
vi.mock("ai", async (orig) => ({ ...(await orig<typeof import("ai")>()), generateText: vi.fn() }));

const { generateText } = await import("ai");
const { generateQuestions, NO_QUESTIONS } = await import("./questions");
const model = vi.mocked(generateText);

const ANSWER: Questions = { language: "en", questions: [], blocks: ["steps"] };
const ok = () => ({ output: ANSWER }) as unknown as Awaited<ReturnType<typeof generateText>>;

beforeEach(() => {
  model.mockReset();
  vi.spyOn(console, "error").mockImplementation(() => {}); // failures are logged on purpose
});

describe("generateQuestions", () => {
  it("returns the model's questions", async () => {
    model.mockResolvedValueOnce(ok());
    expect(await generateQuestions("change a tire")).toEqual(ANSWER);
  });

  it("retries once after a failure", async () => {
    model.mockRejectedValueOnce(new Error("bad JSON")).mockResolvedValueOnce(ok());
    expect(await generateQuestions("change a tire")).toEqual(ANSWER);
    expect(model).toHaveBeenCalledTimes(2);
  });

  it("gives up after two failures with NO_QUESTIONS (never rejects)", async () => {
    model.mockRejectedValue(new Error("down"));
    expect(await generateQuestions("change a tire")).toBe(NO_QUESTIONS);
    expect(model).toHaveBeenCalledTimes(2);
  });

  it("doesn't call the model once the time is up", async () => {
    expect(await generateQuestions("change a tire", AbortSignal.abort())).toBe(NO_QUESTIONS);
    expect(model).not.toHaveBeenCalled();
  });

  it("passes the signal to the model, so a timeout cancels the call", async () => {
    model.mockResolvedValueOnce(ok());
    const signal = new AbortController().signal;
    await generateQuestions("change a tire", signal);
    expect(model.mock.calls[0][0]).toMatchObject({ abortSignal: signal, prompt: "change a tire" });
  });
});
