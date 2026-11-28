/** @vitest-environment jsdom */
import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderUI } from "@/test/render";
import { FeedbackDialog } from "./FeedbackDialog";

function setup() {
  const onSubmit = vi.fn();
  const onClose = vi.fn();
  renderUI(<FeedbackDialog onSubmit={onSubmit} onClose={onClose} />);
  return { onSubmit, onClose, user: userEvent.setup() };
}

describe("FeedbackDialog", () => {
  it("a high rating thanks right away, without a comment field", async () => {
    const { onSubmit, user } = setup();
    await user.click(screen.getByRole("button", { name: "5 stars" }));

    expect(onSubmit).toHaveBeenCalledWith({ rating: 5 });
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Thanks for your feedback!" })).toBeInTheDocument();
  });

  it("a low rating asks what went wrong; Send works with the field empty", async () => {
    const { onSubmit, user } = setup();
    await user.click(screen.getByRole("button", { name: "2 stars" }));

    expect(screen.getByRole("textbox", { name: "What didn’t you like?" })).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledWith({ rating: 2 });
    expect(screen.getByText("Thanks for your feedback!")).toBeInTheDocument();
  });

  it("sends the typed comment", async () => {
    const { onSubmit, user } = setup();
    await user.click(screen.getByRole("button", { name: "3 stars" }));
    await user.type(screen.getByRole("textbox"), "No pictures of the jack");
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledWith({ rating: 3, comment: "No pictures of the jack" });
  });

  it("Escape closes it", async () => {
    const { onClose, user } = setup();
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledOnce();
  });
});
