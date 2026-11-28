/** @vitest-environment jsdom */
import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderUI } from "@/test/render";
import { Sheet } from "./Sheet";

describe("Sheet", () => {
  it("the × in the corner closes it", async () => {
    const onClose = vi.fn();
    renderUI(
      <Sheet labelledBy="t" onClose={onClose}>
        <h2 id="t">Title</h2>
      </Sheet>,
    );
    await userEvent.setup().click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
