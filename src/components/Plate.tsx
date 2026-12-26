"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";

/** Per-image crops, keyed by path so uploading a new cover clears them. */
export const CROPS: Record<string, CSSProperties> = {
  // Crops past product pictures that failed to load when this was captured.
  "/projects/networxhub-catalog.png": {
    "--p": "0 100%",
    "--o": "0 100%",
    "--z": 1.6,
  } as CSSProperties,
  // These interfaces are centred on the page; skip the empty left margin.
  "/projects/growth-agent.jpg": { "--p": "45% 0" } as CSSProperties,
  "/projects/lpo-estimator.jpg": { "--p": "52% 0" } as CSSProperties,
};

/** Share of a screenshot that is empty left margin, skipped in the strip. */
const LEFT_MARGIN: Record<string, CSSProperties> = {
  "/projects/growth-agent.jpg": { "--x": 0.145 } as CSSProperties,
  "/projects/lpo-estimator.jpg": { "--x": 0.17 } as CSSProperties,
};

/** Anything at least this wide is treated as an interface screenshot. */
export const UI_RATIO = 1.7;

export const guessKind = (src: string) =>
  src.includes("images.unsplash.com") ? "photo" : "ui";

/**
 * An image printed in the site's single cobalt ink. It turns full colour when
 * `awake`, or when a parent `.tile` is hovered or focused. Screenshots anchor
 * to their top-left corner, photos to their centre.
 */
export default function Plate({
  src,
  alt,
  sizes,
  className = "",
  eager = false,
  awake = false,
  zoom = true,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  awake?: boolean;
  /** Enlarge screenshots so their interface is readable at tile size. */
  zoom?: boolean;
}) {
  const [measured, setMeasured] = useState<{ src: string; kind: string }>();

  if (!src) {
    return <span className={`plate ${className}`} data-kind="empty" />;
  }

  const kind = measured?.src === src ? measured.kind : guessKind(src);

  return (
    <span
      className={`plate ${className}`}
      data-kind={kind}
      data-zoom={zoom}
      data-awake={awake}
      style={(zoom ? CROPS : LEFT_MARGIN)[src]}
    >
      <span className="plate-media">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          onLoad={(e) => {
            const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
            if (!w || !h) return;
            const next = w / h >= UI_RATIO ? "ui" : "photo";
            if (next !== kind) setMeasured({ src, kind: next });
          }}
        />
      </span>
    </span>
  );
}
