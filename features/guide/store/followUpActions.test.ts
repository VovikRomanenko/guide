import { describe, expect, it } from "vitest";
import type { Article } from "@/lib/schemas";
import type { FollowUp, GuideRecord } from "@/lib/history/types";
import { createGuideStore } from "./createGuideStore";

const article: Article = {
  title: "Tire",
  tldr: "Short.",
  readingMinutes: 3,
  personalization: [],
  safety: { level: "none", title: "", actions: [] },
  blocks: [],
};

const record = (over: Partial<GuideRecord> = {}): GuideRecord => ({
  id: "g1", request: "change a tire", locale: "en", answers: [], blocks: [], articles: { en: article }, images: {}, createdAt: 1,
  ...over,
});

const prose = (md: string) => ({ type: "prose" as const, md });
const answer: FollowUp = { question: "Stuck nut?", locale: "en", blocks: [prose("Use a longer bar.")] };

/** A store over a finished guide. */
function setup(over: Partial<GuideRecord> = {}) {
  const store = createGuideStore();
  const { actions } = store.getState();
  actions.loaded(record(over));
  return { state: () => store.getState(), actions };
}

describe("follow-up", () => {
  it("ask: starts streaming in the language on screen", () => {
    const { state, actions } = setup();
    actions.ask("Stuck nut?");
    expect(state().followUp).toEqual({ question: "Stuck nut?", locale: "en", blocks: [], status: "streaming", attempt: 1 });
  });

  it("only one question per guide", () => {
    const { state, actions } = setup();
    actions.ask("First?");
    actions.ask("Second?");
    expect(state().followUp?.question).toBe("First?");
  });

  it("not while the article is still being written", () => {
    const { state, actions } = setup({ articles: {} });
    actions.ask("Early?");
    expect(state().followUp).toBeNull();
  });

  it("keeps finished blocks' references while streaming", () => {
    const { state, actions } = setup();
    actions.ask("Stuck nut?");
    const first = prose("A");
    actions.followUpUpdate([first, prose("B")]);
    actions.followUpUpdate([prose("A"), prose("B…"), prose("C")]);
    expect(state().followUp?.blocks[0]).toBe(first);
  });

  it("done: finished, and joins the record", () => {
    const { state, actions } = setup();
    actions.ask("Stuck nut?");
    actions.followUpDone(answer);
    expect(state().followUp).toMatchObject({ ...answer, status: "done" });
    expect(state().record?.followUp).toEqual(answer);
  });

  it("failed → retry: streams again from scratch with a new attempt", () => {
    const { state, actions } = setup();
    actions.ask("Stuck nut?");
    actions.followUpUpdate([prose("half")]);
    actions.followUpFailed();
    expect(state().followUp).toMatchObject({ status: "error", blocks: [prose("half")] });

    actions.followUpRetry();
    expect(state().followUp).toMatchObject({ status: "streaming", blocks: [], attempt: 2 });
  });

  it("a new answer drops pictures of an older one, keeps the article's", () => {
    const { state, actions } = setup({ images: { b2: "data:article", q0: "data:abandoned" } });
    actions.ask("Stuck nut?");
    expect(state().images).toEqual({ b2: "data:article" });

    actions.imageReady("q0", "data:first");
    actions.imageFailed("q1");
    actions.followUpFailed();
    actions.followUpRetry();
    expect(state().images).toEqual({ b2: "data:article" });
    expect(state().imageErrors).toEqual({});
  });

  it("off-topic: no blocks; reset brings the question back, so it isn't used up", () => {
    const { state, actions } = setup();
    actions.ask("Mortgage?");
    actions.followUpOffTopic();
    expect(state().followUp).toMatchObject({ status: "offTopic", blocks: [] });
    expect(state().record?.followUp).toBeUndefined();

    actions.followUpReset();
    expect(state().followUp).toBeNull();
    actions.ask("Stuck nut?");
    expect(state().followUp?.question).toBe("Stuck nut?");
  });

  it("off-topic only stops a running stream; reset never drops a saved answer", () => {
    const { state, actions } = setup({ followUp: answer });
    actions.followUpOffTopic();
    actions.followUpReset();
    expect(state().followUp).toMatchObject({ ...answer, status: "done" });
  });

  it("a saved answer opens as done", () => {
    const { state } = setup({ followUp: answer });
    expect(state().followUp).toEqual({ ...answer, status: "done", attempt: 0 });
  });
});
