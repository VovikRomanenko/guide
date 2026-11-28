/** @vitest-environment jsdom */
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderUI } from "@/test/render";
import { AskForm } from "./AskForm";

function setup(initial = "") {
  const onSubmit = vi.fn();
  function Controlled() {
    const [value, setValue] = useState(initial);
    return <AskForm value={value} onChange={setValue} onSubmit={onSubmit} />;
  }
  renderUI(<Controlled />);
  return { onSubmit, user: userEvent.setup(), input: screen.getByRole("textbox", { name: "What do you want to learn?" }) };
}

describe("AskForm", () => {
  it("Enter sends the trimmed request", async () => {
    const { onSubmit, user, input } = setup();
    await user.type(input, "  change a tire  {Enter}");
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith("change a tire");
  });

  it("pre-filled text: the caret starts after it, so typing continues it", async () => {
    const { user, input } = setup("How does a mortgage work");
    expect(input).toHaveFocus();
    expect((input as HTMLTextAreaElement).selectionStart).toBe("How does a mortgage work".length);

    await user.keyboard("?");
    expect(input).toHaveValue("How does a mortgage work?");
  });

  it("Shift+Enter adds a line instead of sending", async () => {
    const { onSubmit, user, input } = setup();
    await user.type(input, "line one{Shift>}{Enter}{/Shift}line two");
    expect(onSubmit).not.toHaveBeenCalled();
    expect(input).toHaveValue("line one\nline two");
  });

  it("needs at least 3 characters", async () => {
    const { onSubmit, user, input } = setup();
    const submit = screen.getByRole("button", { name: /Continue/ });
    await user.type(input, "ab{Enter}");
    expect(submit).toBeDisabled();
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(input, "c");
    expect(submit).toBeEnabled();
  });

  it("shows the length only near the limit", () => {
    setup("x".repeat(401));
    expect(screen.getByText("401/500")).toBeInTheDocument();
  });

  it("no counter for a short request", () => {
    setup("change a tire");
    expect(screen.queryByText(/\/500/)).not.toBeInTheDocument();
  });

  it("a paste that doesn't fit says it was shortened, and the counter turns red", async () => {
    const { user, input } = setup();
    await user.click(input);
    await user.paste("x".repeat(600));
    expect(input).toHaveValue("x".repeat(500));
    expect(screen.getByText(/Shortened to 500 characters/)).toBeInTheDocument();
    expect(screen.getByText(/500\/500/)).toHaveClass("text-danger");

    await user.keyboard("{Backspace}");
    expect(screen.queryByText(/Shortened/)).not.toBeInTheDocument();
  });

  it("a paste that fits says nothing", async () => {
    const { user, input } = setup();
    await user.click(input);
    await user.paste("change a tire");
    expect(screen.queryByText(/Shortened/)).not.toBeInTheDocument();
  });
});
