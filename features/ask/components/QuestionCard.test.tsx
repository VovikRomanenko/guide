/** @vitest-environment jsdom */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Question } from "@/lib/schemas";
import { renderUI } from "@/test/render";
import { QuestionCard, restore } from "./QuestionCard";

const question = (options: string[], multi = true): Question => ({ id: "q", text: "?", options, multi });

describe("restore (previous answer → picked options + free text)", () => {
  const q = question(["Spare wheel", "Jack", "Wrench"]);

  it("starts empty without a previous answer", () => {
    expect(restore(q)).toEqual({ picked: [], other: "" });
  });

  it("splits picked options back out", () => {
    expect(restore(q, "Spare wheel, Jack")).toEqual({ picked: ["Spare wheel", "Jack"], other: "" });
  });

  it("puts anything that isn't an option into free text", () => {
    expect(restore(q, "Jack, a crowbar")).toEqual({ picked: ["Jack"], other: "a crowbar" });
  });

  // Known bug (review item 4): answers are joined with ", ", so an option that itself
  // contains ", " can't be told apart from two answers. Remove `.fails` once it's fixed.
  it.fails("restores an option that contains a comma", () => {
    const withComma = question(["Spare wheel, jack", "Nothing"]);
    expect(restore(withComma, "Spare wheel, jack")).toEqual({ picked: ["Spare wheel, jack"], other: "" });
  });
});

describe("QuestionCard", () => {
  const single = question(["Sedan", "SUV", "Van"], false);
  const multi = question(["Spare wheel", "Jack", "Wrench"], true);

  function setup(q: Question, previous?: string) {
    const onAnswer = vi.fn();
    const onSkip = vi.fn();
    const view = renderUI(<QuestionCard question={q} previous={previous} onAnswer={onAnswer} onSkip={onSkip} />);
    return { onAnswer, onSkip, view, user: userEvent.setup() };
  }

  // The 180 ms beat runs on fake timers. These tests click with the synchronous fireEvent:
  // user-event awaits a setTimeout(0) after each action, which would never fire here.
  describe("single choice: the beat before moving on", () => {
    beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] }));
    afterEach(() => vi.useRealTimers());
    const tap = (name: string) => fireEvent.click(screen.getByRole("radio", { name }));

    it("shows the pick, then answers after the beat", () => {
      const { onAnswer } = setup(single);
      tap("SUV");
      expect(screen.getByRole("radio", { name: "SUV" })).toHaveAttribute("aria-checked", "true");
      expect(onAnswer).not.toHaveBeenCalled();

      act(() => vi.advanceTimersByTime(180));
      expect(onAnswer).toHaveBeenCalledExactlyOnceWith("SUV");
    });

    it("a quick second tap answers once, with the last pick", () => {
      const { onAnswer } = setup(single);
      tap("SUV");
      tap("Van");
      act(() => vi.advanceTimersByTime(500));
      expect(onAnswer).toHaveBeenCalledExactlyOnceWith("Van");
    });

    it("leaving before the beat cancels the answer", () => {
      const { onAnswer, view } = setup(single);
      tap("SUV");
      view.unmount();
      act(() => vi.advanceTimersByTime(500));
      expect(onAnswer).not.toHaveBeenCalled();
    });
  });

  it("multiple choice: Continue is off until something is picked, then sends the picks", async () => {
    const { onAnswer, user } = setup(multi);
    const next = screen.getByRole("button", { name: /Continue/ });
    expect(next).toBeDisabled();

    await user.click(screen.getByRole("checkbox", { name: "Spare wheel" }));
    await user.click(screen.getByRole("checkbox", { name: "Wrench" }));
    await user.click(screen.getByRole("checkbox", { name: "Spare wheel" })); // un-pick
    await user.click(next);
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith("Wrench");
  });

  it("free text: 'Something else…' opens a field and sends the trimmed text", async () => {
    const { onAnswer, user } = setup(single);
    await user.click(screen.getByRole("button", { name: /Something else/ }));
    await user.type(screen.getByPlaceholderText("Type your answer"), "  Pickup truck  {Enter}");
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith("Pickup truck");
  });

  it("free text: Done appears with the field, is off while it's empty, then sends the text", async () => {
    const { onAnswer, user } = setup(single);
    expect(screen.queryByRole("button", { name: /Done/ })).toBeNull();
    await user.click(screen.getByRole("button", { name: /Something else/ }));
    const done = screen.getByRole("button", { name: /Done/ });
    expect(done).toBeDisabled();
    await user.type(screen.getByPlaceholderText("Type your answer"), "Pickup truck");
    await user.click(done);
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith("Pickup truck");
  });

  it("free text on a multiple-choice question is added to the picks", async () => {
    const { onAnswer, user } = setup(multi);
    await user.click(screen.getByRole("checkbox", { name: "Jack" }));
    await user.click(screen.getByRole("button", { name: /Something else/ }));
    await user.type(screen.getByPlaceholderText("Type your answer"), "crowbar{Enter}");
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith("Jack, crowbar");
  });

  it("Skip", async () => {
    const { onSkip, onAnswer, user } = setup(single);
    await user.click(screen.getByRole("button", { name: /Skip/ }));
    expect(onSkip).toHaveBeenCalledOnce();
    expect(onAnswer).not.toHaveBeenCalled();
  });

  it("coming back shows the previous answer: picks ticked, free text filled in", () => {
    setup(multi, "Jack, crowbar");
    expect(screen.getByRole("checkbox", { name: "Jack" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("checkbox", { name: "Wrench" })).toHaveAttribute("aria-checked", "false");
    expect(screen.getByPlaceholderText("Type your answer")).toHaveValue("crowbar");
  });
});
