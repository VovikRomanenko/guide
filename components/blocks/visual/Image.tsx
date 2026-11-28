"use client";

import { useState } from "react";
import type { BlockProps } from "../types";

/**
 * The picture is generated elsewhere (useIllustrations) and arrives via `image`.
 * Waiting → shimmer frame. Failed or over the cap → just the caption.
 */
export function Image({ block, image }: BlockProps<"image">) {
  // Which src has loaded, not just "loaded": a new picture (after a retry) fades in again.
  const [loadedSrc, setLoadedSrc] = useState<string>();
  const loaded = image?.src !== undefined && loadedSrc === image.src;

  if (image?.failed) {
    return block.caption ? (
      <figure>
        <Caption text={block.caption} />
      </figure>
    ) : null;
  }

  return (
    <figure>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line bg-card">
        {!loaded && <div aria-hidden className="shimmer absolute inset-0" />}
        {image?.src && (
          // eslint-disable-next-line @next/next/no-img-element -- data: URL from our API, next/image adds nothing here
          <img
            src={image.src}
            alt={block.alt ?? ""}
            onLoad={() => setLoadedSrc(image.src)}
            className={`size-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
      {block.caption && <Caption text={block.caption} />}
    </figure>
  );
}

function Caption({ text }: { text: string }) {
  return <figcaption className="mt-2 text-sm leading-relaxed text-muted">{text}</figcaption>;
}
