/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { BlockProps } from "./types";
import { Callout } from "./text/Callout";
import { Checklist } from "./procedural/Checklist";
import { Steps } from "./procedural/Steps";
// Aliased: the a11y lint rule mistakes a component named `Image` for an <img> without alt.
import { Image as ImageBlock } from "./visual/Image";
import { PlaceholderBlock } from "./PlaceholderBlock";

const base = { id: "b0", complete: true };

describe("Callout", () => {
  it("renders a known tone with its title and markdown text", () => {
    render(<Callout {...base} block={{ type: "callout", tone: "warning", title: "Careful", text: "Use **gloves**." }} />);
    expect(screen.getByText("Careful")).toBeInTheDocument();
    expect(screen.getByText("gloves").tagName).toBe("STRONG");
  });

  it("waits while the tone is still half-streamed, so the color never jumps", () => {
    const { container } = render(<Callout {...base} block={{ type: "callout", tone: "war" as never, title: "Careful" }} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("Checklist", () => {
  it("ticks and unticks items on screen", async () => {
    const user = userEvent.setup();
    render(<Checklist {...base} block={{ type: "checklist", title: "Bring", items: ["Jack", "Gloves"] }} />);
    const jack = screen.getByRole("checkbox", { name: "Jack" });

    await user.click(jack);
    expect(jack).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("checkbox", { name: "Gloves" })).toHaveAttribute("aria-checked", "false");

    await user.click(jack);
    expect(jack).toHaveAttribute("aria-checked", "false");
  });
});

describe("Steps", () => {
  it("numbers the steps and skips holes of a streaming list", () => {
    render(
      <Steps
        {...base}
        block={{ type: "steps", title: "Do it", items: [{ title: "Loosen nuts" }, undefined, { title: "Jack it up", tip: "Slowly" }] }}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[1]).toHaveTextContent("2Jack it up");
    expect(screen.getByText("Slowly")).toBeInTheDocument();
  });
});

describe("Image", () => {
  const block: BlockProps<"image">["block"] = { type: "image", alt: "Where the jack goes", caption: "Jack point" };
  const shimmer = (c: HTMLElement) => c.querySelector(".shimmer");

  it("shimmers until the picture arrives and loads, then fades it in", () => {
    const { container, rerender } = render(<ImageBlock {...base} block={block} image={{ failed: false }} />);
    expect(shimmer(container)).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();

    rerender(<ImageBlock {...base} block={block} image={{ src: "data:a", failed: false }} />);
    const img = screen.getByRole("img", { name: "Where the jack goes" });
    expect(img).toHaveClass("opacity-0");

    fireEvent.load(img);
    expect(img).toHaveClass("opacity-100");
    expect(shimmer(container)).not.toBeInTheDocument();
  });

  it("a new picture (after a retry) fades in again", () => {
    const { container, rerender } = render(<ImageBlock {...base} block={block} image={{ src: "data:a", failed: false }} />);
    fireEvent.load(screen.getByRole("img"));

    rerender(<ImageBlock {...base} block={block} image={{ src: "data:b", failed: false }} />);
    expect(screen.getByRole("img")).toHaveClass("opacity-0");
    expect(shimmer(container)).toBeInTheDocument();
  });

  it("a failed picture leaves only the caption", () => {
    const { container } = render(<ImageBlock {...base} block={block} image={{ failed: true }} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(shimmer(container)).not.toBeInTheDocument();
    expect(screen.getByText("Jack point")).toBeInTheDocument();
  });
});

describe("PlaceholderBlock", () => {
  afterEach(() => vi.unstubAllEnvs());
  const block = { type: "unknown" } as unknown as BlockProps["block"];

  it("shows the raw block in development", () => {
    render(<PlaceholderBlock {...base} block={block} />);
    expect(screen.getByText("unknown")).toBeInTheDocument();
  });

  it("shows nothing to readers in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    const { container } = render(<PlaceholderBlock {...base} block={block} />);
    expect(container).toBeEmptyDOMElement();
  });
});
