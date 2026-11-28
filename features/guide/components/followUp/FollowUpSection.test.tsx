/** @vitest-environment jsdom */
import { describe, expect, it, vi } from "vitest";
import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Article } from "@/lib/schemas";
import type { GuideRecord } from "@/lib/history/types";
import { renderUI } from "@/test/render";
import { GuideStoreProvider, useGuideStoreApi } from "../../store/GuideStoreProvider";
import type { GuideStoreApi } from "../../store/createGuideStore";
import { FollowUpSection } from "./FollowUpSection";

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

const article: Article = {
  title: "Tire",
  tldr: "Short.",
  readingMinutes: 3,
  personalization: [],
  safety: { level: "none", title: "", actions: [] },
  blocks: [],
};

/** Renders the section over a store holding a finished guide. */
function setup(over: Partial<GuideRecord> = {}) {
  let store!: GuideStoreApi;
  function Capture() {
    store = useGuideStoreApi();
    return null;
  }
  renderUI(
    <GuideStoreProvider>
      <Capture />
      <FollowUpSection />
    </GuideStoreProvider>,
  );
  act(() =>
    store.getState().actions.loaded({
      id: "g1", request: "tire", locale: "en", answers: [], blocks: [], images: {}, createdAt: 1, articles: { en: article },
      ...over,
    }),
  );
  return { store, user: userEvent.setup() };
}

describe("FollowUpSection", () => {
  it("asks: the popup closes, the question shows with 'writing…', the button is gone", async () => {
    const { store, user } = setup();
    await user.click(screen.getByRole("button", { name: /Still have a question/ }));

    const ask = screen.getByRole("button", { name: "Ask" });
    expect(ask).toBeDisabled();

    await user.type(screen.getByRole("textbox", { name: "Ask about this guide" }), "  What if a nut is stuck?  ");
    await user.click(ask);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "What if a nut is stuck?" })).toBeInTheDocument();
    expect(screen.getByText("Writing the answer…")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Still have a question/ })).not.toBeInTheDocument();
    expect(store.getState().followUp?.question).toBe("What if a nut is stuck?");
  });

  it("renders the answer blocks as they stream", () => {
    const { store } = setup();
    act(() => store.getState().actions.ask("Stuck nut?"));
    act(() => store.getState().actions.followUpUpdate([{ type: "prose", md: "Use a longer bar." }]));
    expect(screen.getByText("Use a longer bar.")).toBeInTheDocument();
  });

  it("a broken answer offers a retry that streams again", async () => {
    const { store, user } = setup();
    act(() => store.getState().actions.ask("Stuck nut?"));
    act(() => store.getState().actions.followUpFailed());

    expect(screen.getByRole("alert")).toHaveTextContent("The answer stopped halfway.");
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(store.getState().followUp?.status).toBe("streaming");
  });

  it("off-topic: offers a new guide with the question pre-filled on the home page", async () => {
    const { store, user } = setup();
    act(() => store.getState().actions.ask("How does a mortgage work?"));
    act(() => store.getState().actions.followUpOffTopic());

    expect(screen.getByText("That’s a different topic")).toBeInTheDocument();
    expect(screen.getByText(/This guide is about “Tire”/)).toBeInTheDocument();
    expect(screen.queryByText("Writing the answer…")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Write a new guide" }));
    expect(router.push).toHaveBeenCalledWith("/?q=How%20does%20a%20mortgage%20work%3F");
  });

  it("off-topic → 'Ask something else' opens the popup and asks the new question", async () => {
    const { store, user } = setup();
    act(() => store.getState().actions.ask("Mortgage?"));
    act(() => store.getState().actions.followUpOffTopic());

    await user.click(screen.getByRole("button", { name: "Ask something else" }));
    await user.type(screen.getByRole("textbox"), "Spare tire pressure?");
    await user.click(screen.getByRole("button", { name: "Ask" }));

    expect(store.getState().followUp).toMatchObject({ question: "Spare tire pressure?", status: "streaming" });
    expect(screen.queryByText("Mortgage?")).not.toBeInTheDocument();
  });

  it("off-topic → cancelling the popup keeps the card", async () => {
    const { store, user } = setup();
    act(() => store.getState().actions.ask("Mortgage?"));
    act(() => store.getState().actions.followUpOffTopic());

    await user.click(screen.getByRole("button", { name: "Ask something else" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(store.getState().followUp?.status).toBe("offTopic");
    expect(screen.getByRole("button", { name: "Ask something else" })).toBeInTheDocument();
  });

  it("a saved answer opens without the button", () => {
    setup({ followUp: { question: "Stuck nut?", locale: "en", blocks: [{ type: "prose", md: "Use a longer bar." }] } });
    expect(screen.getByRole("heading", { name: "Stuck nut?" })).toBeInTheDocument();
    expect(screen.getByText("Use a longer bar.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Still have a question/ })).not.toBeInTheDocument();
  });

  it("no button while the article is still being written", () => {
    setup({ articles: {} });
    expect(screen.queryByRole("button", { name: /Still have a question/ })).not.toBeInTheDocument();
  });
});
