import { describe, expect, it } from "vitest";
import type { Article, PartialArticle } from "@/lib/schemas";
import type { GuideRecord } from "@/lib/history/types";
import { createGuideStore } from "./createGuideStore";

const article = (title: string, blocks: Article["blocks"] = []): Article => ({
  title,
  tldr: "Short.",
  readingMinutes: 3,
  personalization: [],
  safety: { level: "none", title: "", actions: [] },
  blocks,
});

const prose = (md: string) => ({ type: "prose" as const, md });

const record = (over: Partial<GuideRecord> = {}): GuideRecord => ({
  id: "g1",
  request: "change a tire",
  locale: "en",
  answers: [],
  blocks: [],
  articles: {},
  images: {},
  createdAt: 1,
  ...over,
});

function setup() {
  const store = createGuideStore();
  return { store, state: () => store.getState(), actions: store.getState().actions };
}

describe("loaded", () => {
  it("opens a finished guide with its pictures", () => {
    const { state, actions } = setup();
    const a = article("Tire");
    actions.loaded(record({ articles: { en: a }, images: { b2: "data:img" } }));
    expect(state()).toMatchObject({ status: "done", locale: "en", article: a, images: { b2: "data:img" } });
  });

  it("starts writing when there is no article yet, ignoring pictures of an abandoned one", () => {
    const { state, actions } = setup();
    actions.loaded(record({ images: { b2: "data:old" } }));
    expect(state()).toMatchObject({ status: "streaming", article: null, images: {} });
  });
});

describe("streamUpdate", () => {
  it("keeps finished blocks as the same objects, so their components don't re-render", () => {
    const { state, actions } = setup();
    // useObject re-parses the whole stream on every chunk: every block arrives as a new object.
    actions.streamUpdate({ title: "T", blocks: [prose("one"), prose("tw")] } as PartialArticle);
    const first = state().article!.blocks![0];

    actions.streamUpdate({ title: "T", blocks: [prose("one"), prose("two"), prose("thr")] } as PartialArticle);
    const blocks = state().article!.blocks!;

    expect(blocks[0]).toBe(first); // finished before → same reference
    expect(blocks[1]).toEqual(prose("two")); // was the last (still growing) → takes the new value
    expect(blocks[2]).toEqual(prose("thr"));
  });

  it("starts from scratch after streamStarted (a new stream never reuses old blocks)", () => {
    const { state, actions } = setup();
    actions.streamUpdate({ blocks: [prose("old a"), prose("old b"), prose("old c")] } as PartialArticle);
    actions.streamStarted();
    expect(state().article).toBeNull();

    actions.streamUpdate({ blocks: [prose("new a"), prose("new b")] } as PartialArticle);
    expect(state().article!.blocks).toEqual([prose("new a"), prose("new b")]);
  });
});

describe("streamDone", () => {
  it("adds the finished language to the record, so switching back needs no request", () => {
    const { state, actions } = setup();
    actions.loaded(record());
    const a = article("Tire");
    actions.streamDone(a);
    expect(state().status).toBe("done");
    expect(state().record!.articles.en).toBe(a);
  });
});

describe("retry", () => {
  it("rewriting drops the pictures: new blocks at the same ids", () => {
    const { state, actions } = setup();
    actions.loaded(record());
    actions.imageReady("b2", "data:img");
    actions.imageFailed("b5");
    actions.streamFailed();

    actions.retry();
    expect(state()).toMatchObject({ status: "streaming", article: null, images: {}, imageErrors: {}, attempt: 1 });
  });

  it("re-translating keeps the pictures: the blocks stay the same", () => {
    const { state, actions } = setup();
    actions.loaded(record({ articles: { en: article("Tire") }, images: { b2: "data:img" } }));
    actions.translate("uk");
    actions.streamFailed();

    actions.retry();
    expect(state()).toMatchObject({ status: "streaming", job: "translate", images: { b2: "data:img" } });
  });
});

describe("translate", () => {
  it("translates the article on screen", () => {
    const { state, actions } = setup();
    const en = article("Tire");
    actions.loaded(record({ articles: { en } }));

    actions.translate("uk");
    expect(state()).toMatchObject({ job: "translate", source: en, locale: "uk", status: "streaming", article: null, attempt: 1 });
  });

  it("does nothing while a stream is running", () => {
    const { state, actions } = setup();
    actions.loaded(record()); // no article → writing
    actions.translate("uk");
    expect(state()).toMatchObject({ job: "write", locale: "en" });
  });
});

describe("showLocale", () => {
  it("switches to a saved language at once", () => {
    const { state, actions } = setup();
    const uk = article("Колесо");
    actions.loaded(record({ articles: { en: article("Tire"), uk } }));
    actions.showLocale("uk");
    expect(state()).toMatchObject({ locale: "uk", article: uk, status: "done" });
  });

  it("ignores a language that isn't saved", () => {
    const { state, actions } = setup();
    actions.loaded(record({ articles: { en: article("Tire") } }));
    actions.showLocale("de");
    expect(state().locale).toBe("en");
  });
});

describe("follow-up translation", () => {
  const original = { question: "Stuck nut?", locale: "en" as const, blocks: [prose("Use a longer bar.")] };
  const uk = { question: "Гайка застрягла?", blocks: [prose("Візьміть довший важіль.")] };

  it("a finished translation brings the follow-up into the new language", () => {
    const { state, actions } = setup();
    actions.loaded(record({ articles: { en: article("Tire") }, followUp: original }));
    actions.translate("uk");
    actions.streamDone(article("Колесо"), uk);

    expect(state().followUp).toMatchObject({ ...uk, locale: "uk", status: "done" });
    expect(state().record?.followUp).toEqual({ ...original, translations: { uk } });
  });

  it("switching languages switches the follow-up; a language without its translation shows the original", () => {
    const { state, actions } = setup();
    actions.loaded(
      record({
        locale: "uk",
        articles: { en: article("Tire"), uk: article("Колесо"), de: article("Reifen") },
        followUp: { ...original, translations: { uk } },
      }),
    );
    expect(state().followUp).toMatchObject({ ...uk, locale: "uk" });

    actions.showLocale("en");
    expect(state().followUp).toMatchObject({ question: "Stuck nut?", locale: "en" });
    actions.showLocale("de");
    expect(state().followUp).toMatchObject({ question: "Stuck nut?", locale: "en" });
  });

  it("a follow-up still streaming is left alone", () => {
    const { state, actions } = setup();
    actions.loaded(record({ articles: { en: article("Tire"), uk: article("Колесо") } }));
    actions.ask("Stuck nut?");
    actions.showLocale("uk");
    expect(state().followUp).toMatchObject({ question: "Stuck nut?", locale: "en", status: "streaming" });
  });
});

describe("feedbackGiven", () => {
  it("stores the rating on the record", () => {
    const { state, actions } = setup();
    actions.loaded(record({ articles: { en: article("Tire") } }));
    actions.feedbackGiven({ rating: 2, comment: "Too long" });
    expect(state().record?.feedback).toEqual({ rating: 2, comment: "Too long" });
  });
});
