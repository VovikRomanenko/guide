/** @vitest-environment jsdom */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
import type { Article } from "@/lib/schemas";
import { GuideStoreProvider, useGuideStoreApi } from "../store/GuideStoreProvider";
import type { GuideStoreApi } from "../store/createGuideStore";
import { useFollowUpStream } from "./useFollowUpStream";

// useObject stand-in: the test sets what "arrived" and re-renders.
const stream = vi.hoisted(() => ({ object: undefined as unknown, submit: vi.fn(), stop: vi.fn() }));
vi.mock("@ai-sdk/react", () => ({
  useObject: () => ({ object: stream.object, submit: stream.submit, stop: stream.stop }),
}));
vi.mock("@/lib/history/guides", () => ({ saveFollowUp: vi.fn(() => Promise.resolve()) }));

const article: Article = {
  title: "Tire",
  tldr: "Short.",
  readingMinutes: 3,
  personalization: [],
  safety: { level: "none", title: "", actions: [] },
  blocks: [],
};

function setup() {
  let store!: GuideStoreApi;
  function Harness() {
    store = useGuideStoreApi();
    useFollowUpStream();
    return null;
  }
  const view = render(
    <GuideStoreProvider>
      <Harness />
    </GuideStoreProvider>,
  );
  act(() =>
    store.getState().actions.loaded({
      id: "g1", request: "tire", locale: "en", answers: [], blocks: [], images: {}, createdAt: 1, articles: { en: article },
    }),
  );
  /** A new chunk from the stream. */
  const arrive = (object: unknown) => {
    stream.object = object;
    view.rerender(
      <GuideStoreProvider>
        <Harness />
      </GuideStoreProvider>,
    );
  };
  return { store: () => store.getState(), arrive };
}

describe("useFollowUpStream", () => {
  beforeEach(() => {
    stream.object = undefined;
    stream.submit.mockClear();
    stream.stop.mockClear();
  });

  it("sends the guide on screen with the question", () => {
    const { store } = setup();
    act(() => store().actions.ask("Stuck nut?"));
    expect(stream.submit).toHaveBeenCalledWith(expect.objectContaining({ request: "tire", article, question: "Stuck nut?", locale: "en" }));
  });

  it("off-topic on the first chunk: stops the stream; a new question after reset starts a new one", () => {
    const { store, arrive } = setup();
    act(() => store().actions.ask("Mortgage?"));
    act(() => arrive({ offTopic: true }));

    expect(stream.stop).toHaveBeenCalled();
    expect(store().followUp?.status).toBe("offTopic");

    act(() => store().actions.followUpReset());
    act(() => store().actions.ask("Stuck nut?"));
    expect(stream.submit).toHaveBeenCalledTimes(2);
    expect(stream.submit).toHaveBeenLastCalledWith(expect.objectContaining({ question: "Stuck nut?" }));
  });
});
