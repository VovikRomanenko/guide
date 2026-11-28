/** @vitest-environment jsdom */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Questions } from "@/lib/schemas";
import { renderUI } from "@/test/render";

const router = { push: vi.fn(), replace: vi.fn(), refresh: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/history/guides", () => ({ createGuide: vi.fn() }));
vi.mock("@/components/blocks/preload", () => ({ preloadBlocks: vi.fn() }));
vi.mock("@/i18n/actions", () => ({ setLocale: vi.fn() }));

const { createGuide } = await import("@/lib/history/guides");
const { AskScreen } = await import("./AskScreen");
const save = vi.mocked(createGuide);

const QUESTIONS: Questions = {
  language: "uk",
  blocks: ["steps"],
  questions: [{ id: "car", text: "Яка у тебе машина?", options: ["Седан", "Позашляховик"], multi: false }],
};

/** The questions arrive as a promise (read with `use()`): an async act lets React resume after it resolves. */
async function setup(data: Questions) {
  await act(async () => {
    renderUI(<AskScreen request="поміняти колесо" questions={Promise.resolve(data)} />);
  });
  return userEvent.setup();
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {}); // a failed save is logged on purpose
});

describe("AskScreen", () => {
  it("asks the questions in the language of the request (buttons included)", async () => {
    await setup(QUESTIONS);
    expect(await screen.findByRole("heading", { name: "Яка у тебе машина?" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Пропустити/ })).toBeInTheDocument();
  });

  it("after the last answer saves the guide and opens it, replacing the questions in history", async () => {
    save.mockResolvedValue("g42");
    const user = await setup(QUESTIONS);
    await user.click(await screen.findByRole("radio", { name: "Седан" }));

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/guide/g42"));
    expect(save).toHaveBeenCalledExactlyOnceWith({
      request: "поміняти колесо",
      locale: "uk",
      blocks: ["steps"],
      answers: [{ id: "car", question: "Яка у тебе машина?", answer: "Седан" }],
    });
  });

  it("with nothing to ask, goes straight to writing", async () => {
    save.mockResolvedValue("g7");
    await setup({ language: "de", questions: [], blocks: [] });
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/guide/g7"));
    expect(save).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ locale: "de", answers: [] }));
  });

  it("if saving fails, says so and can try again with the same answers", async () => {
    save.mockRejectedValueOnce(new Error("quota")).mockResolvedValueOnce("g9");
    const user = await setup({ language: "en", questions: [], blocks: [] });

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Couldn't save the guide on this device.");
    expect(router.replace).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/guide/g9"));
    expect(save).toHaveBeenCalledTimes(2);
    expect(save.mock.calls[1][0]).toEqual(save.mock.calls[0][0]);
  });

  it("Back on the first question leaves to the home page", async () => {
    const user = await setup(QUESTIONS);
    await screen.findByRole("heading", { name: "Яка у тебе машина?" });
    await user.click(screen.getByRole("button", { name: "Назад" }));
    expect(router.push).toHaveBeenCalledWith("/");
  });
});
