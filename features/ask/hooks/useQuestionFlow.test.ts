/** @vitest-environment jsdom */
import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import type { Question } from "@/lib/schemas";
import { useQuestionFlow } from "./useQuestionFlow";

const q = (id: string): Question => ({ id, text: `${id}?`, options: ["a", "b"], multi: false });
const QUESTIONS = [q("car"), q("tools"), q("level")];

function setup() {
  const onDone = vi.fn();
  const hook = renderHook(() => useQuestionFlow(QUESTIONS, onDone));
  return { onDone, flow: () => hook.result.current };
}

describe("useQuestionFlow", () => {
  it("walks forward one question per answer and reports all answers at the end", () => {
    const { onDone, flow } = setup();
    expect(flow().question.id).toBe("car");

    act(() => flow().answer("Sedan"));
    expect(flow().index).toBe(1);
    expect(flow().direction).toBe(1);

    act(() => flow().answer("Jack"));
    act(() => flow().answer("Never"));

    expect(onDone).toHaveBeenCalledOnce();
    expect(onDone).toHaveBeenCalledWith([
      { id: "car", question: "car?", answer: "Sedan" },
      { id: "tools", question: "tools?", answer: "Jack" },
      { id: "level", question: "level?", answer: "Never" },
    ]);
  });

  it("leaves skipped questions out of the result", () => {
    const { onDone, flow } = setup();
    act(() => flow().answer("Sedan"));
    act(() => flow().skip());
    act(() => flow().answer("Never"));
    expect(onDone.mock.calls[0][0].map((a: { id: string }) => a.id)).toEqual(["car", "level"]);
  });

  it("goes back with the previous answer kept, and slides the other way", () => {
    const { flow } = setup();
    act(() => flow().answer("Sedan"));

    let moved = false;
    act(() => {
      moved = flow().back();
    });
    expect(moved).toBe(true);
    expect(flow().index).toBe(0);
    expect(flow().direction).toBe(-1);
    expect(flow().previous).toBe("Sedan");
  });

  it("skipping a question that had an answer forgets it", () => {
    const { onDone, flow } = setup();
    act(() => flow().answer("Sedan"));
    act(() => void flow().back());
    act(() => flow().skip());
    act(() => flow().answer("Jack"));
    act(() => flow().answer("Never"));
    expect(onDone.mock.calls[0][0].map((a: { id: string }) => a.id)).toEqual(["tools", "level"]);
  });

  it("can't go back from the first question (the caller leaves the screen)", () => {
    const { flow } = setup();
    let moved = true;
    act(() => {
      moved = flow().back();
    });
    expect(moved).toBe(false);
    expect(flow().index).toBe(0);
  });
});
