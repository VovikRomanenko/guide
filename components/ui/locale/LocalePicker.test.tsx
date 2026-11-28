/** @vitest-environment jsdom */
import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderUI } from "@/test/render";
import { LocalePicker } from "./LocalePicker";

function setup({ busy = false } = {}) {
  const onPick = vi.fn();
  renderUI(<LocalePicker current="en" onPick={onPick} busy={busy} />);
  return { onPick, user: userEvent.setup(), toggle: screen.getByRole("button", { name: "Language" }) };
}

describe("LocalePicker", () => {
  it("opens a list of languages and marks the current one", async () => {
    const { user, toggle } = setup();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "Deutsch" })).not.toBeInTheDocument();

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "English" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Deutsch" })).not.toHaveAttribute("aria-current");
  });

  it("picking another language reports it and closes the menu", async () => {
    const { onPick, user, toggle } = setup();
    await user.click(toggle);
    await user.click(screen.getByRole("button", { name: "Українська" }));
    expect(onPick).toHaveBeenCalledExactlyOnceWith("uk");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("picking the current language just closes the menu", async () => {
    const { onPick, user, toggle } = setup();
    await user.click(toggle);
    await user.click(screen.getByRole("button", { name: "English" }));
    expect(onPick).not.toHaveBeenCalled();
  });

  it("closes on Escape and on a click outside", async () => {
    const { user, toggle } = setup();
    await user.click(toggle);
    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    await user.click(document.body);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("is disabled while busy", () => {
    const { toggle } = setup({ busy: true });
    expect(toggle).toBeDisabled();
  });
});
