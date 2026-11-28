/** @vitest-environment jsdom */
import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { GuideRecord } from "@/lib/history/types";
import { renderUI } from "@/test/render";
import { RecentGuides } from "./RecentGuides";

const guide: GuideRecord = {
  id: "g1", request: "change a tire", locale: "en", answers: [], blocks: [], images: {}, articles: {}, createdAt: Date.now(),
};
vi.mock("../hooks/useRecentGuides", () => ({ useRecentGuides: () => [guide] }));

describe("RecentGuides", () => {
  it("starts folded and opens on a tap", async () => {
    renderUI(<RecentGuides />);
    const toggle = screen.getByRole("button", { name: /Your guides/ });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link", { name: /change a tire/ })).not.toBeInTheDocument();

    await userEvent.setup().click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: /change a tire/ })).toBeInTheDocument();
  });
});
