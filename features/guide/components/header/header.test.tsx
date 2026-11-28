/** @vitest-environment jsdom */
import { describe, expect, it } from "vitest";
import { act, screen } from "@testing-library/react";
import type { Article } from "@/lib/schemas";
import { renderUI } from "@/test/render";
import { GuideStoreProvider, useGuideStoreApi } from "../../store/GuideStoreProvider";
import type { GuideStoreApi } from "../../store/createGuideStore";
import { ArticleHeader } from "./ArticleHeader";

const article = (over: Partial<Article>): Article => ({
  title: "Change a flat tire",
  tldr: "Park safely, then swap the wheel.",
  readingMinutes: 4.4,
  personalization: [],
  safety: { level: "none", title: "", actions: [] },
  blocks: [],
  ...over,
});

/** Renders the header over a store holding `a` as the finished article. */
function renderHeader(a: Article) {
  let store!: GuideStoreApi;
  function Capture() {
    store = useGuideStoreApi();
    return null;
  }
  renderUI(
    <GuideStoreProvider>
      <Capture />
      <ArticleHeader />
    </GuideStoreProvider>,
  );
  act(() =>
    store.getState().actions.loaded({
      id: "g1", request: "tire", locale: "en", answers: [], blocks: [], images: {}, createdAt: 1, articles: { en: a },
    }),
  );
}

describe("ArticleHeader", () => {
  it("shows the title, reading time and the short answer", () => {
    renderHeader(article({}));
    expect(screen.getByRole("heading", { level: 1, name: "Change a flat tire" })).toBeInTheDocument();
    expect(screen.getByText("4 min read")).toBeInTheDocument();
    expect(screen.getByText("Park safely, then swap the wheel.")).toBeInTheDocument();
  });

  it("'stop': an alert with numbered actions, placed before the short answer", () => {
    renderHeader(article({ safety: { level: "stop", title: "Get off the road", actions: ["Hazard lights on", "Call 112"] } }));
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Get off the road");
    expect(alert).toHaveTextContent("1Hazard lights on");
    expect(alert).toHaveTextContent("2Call 112");

    const tldr = screen.getByText("Park safely, then swap the wheel.");
    expect(alert.compareDocumentPosition(tldr) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("'caution': a note after the short answer, no alert", () => {
    renderHeader(article({ safety: { level: "caution", title: "Use the right jack point", actions: [] } }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    const note = screen.getByRole("note");
    expect(note).toHaveTextContent("Use the right jack point");

    const tldr = screen.getByText("Park safely, then swap the wheel.");
    expect(note.compareDocumentPosition(tldr) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
  });

  it("'none': no safety card at all", () => {
    renderHeader(article({}));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.queryByRole("note")).not.toBeInTheDocument();
  });

  it("'Written for you' lists how the answers shaped the guide, only when there are any", () => {
    renderHeader(article({ personalization: ["You have a scissor jack", "Sedan jack points"] }));
    const section = screen.getByRole("region", { name: "Written for you" });
    expect(section).toHaveTextContent("You have a scissor jack");
    expect(section).toHaveTextContent("Sedan jack points");
  });

  it("no 'Written for you' without personalization", () => {
    renderHeader(article({}));
    expect(screen.queryByRole("region", { name: "Written for you" })).not.toBeInTheDocument();
  });
});
