/** @vitest-environment jsdom */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { THANKS_MS, useFeedbackFlow } from "./useFeedbackFlow";

function setup() {
  const onSubmit = vi.fn();
  const onClose = vi.fn();
  const hook = renderHook(() => useFeedbackFlow(onSubmit, onClose));
  return { onSubmit, onClose, flow: () => hook.result.current };
}

describe("useFeedbackFlow", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it.each([4, 5])("%i stars: submits at once, thanks, closes after THANKS_MS", (rating) => {
    const { onSubmit, onClose, flow } = setup();
    act(() => flow().rate(rating));

    expect(onSubmit).toHaveBeenCalledWith({ rating });
    expect(flow().step).toEqual({ name: "thanks" });

    act(() => vi.advanceTimersByTime(THANKS_MS - 1));
    expect(onClose).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it.each([1, 2, 3])("%i stars: asks what went wrong before submitting", (rating) => {
    const { onSubmit, flow } = setup();
    act(() => flow().rate(rating));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(flow().step).toEqual({ name: "comment", rating });
  });

  it("sends the trimmed comment with the rating, then thanks and closes", () => {
    const { onSubmit, onClose, flow } = setup();
    act(() => flow().rate(2));
    act(() => flow().sendComment("  Too long  "));

    expect(onSubmit).toHaveBeenCalledWith({ rating: 2, comment: "Too long" });
    expect(flow().step).toEqual({ name: "thanks" });
    act(() => vi.advanceTimersByTime(THANKS_MS));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("an empty comment sends the rating alone", () => {
    const { onSubmit, flow } = setup();
    act(() => flow().rate(1));
    act(() => flow().sendComment("   "));
    expect(onSubmit).toHaveBeenCalledWith({ rating: 1 });
  });

  it("changing a low rating to a high one on the comment step just thanks", () => {
    const { onSubmit, flow } = setup();
    act(() => flow().rate(3));
    act(() => flow().rate(5));
    expect(onSubmit).toHaveBeenCalledOnce();
    expect(onSubmit).toHaveBeenCalledWith({ rating: 5 });
  });
});
