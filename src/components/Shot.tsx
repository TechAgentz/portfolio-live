"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { CROPS, UI_RATIO, guessKind } from "./Plate";

/** Average brightness above which a screenshot is printed as a negative. */
const PALE = 0.6;

/** Crops for the wide sheets and the small rows, keyed by cover path. */
const WIDE: Record<string, CSSProperties> = {
  ...CROPS,
  "/projects/growth-agent.jpg": { "--p": "25% 0" } as CSSProperties,
  "/projects/lpo-estimator.jpg": {
    "--p": "52% 0",
    "--o": "30% 0",
  } as CSSProperties,
};
const SMALL: Record<string, CSSProperties> = {
  ...WIDE,
  "/projects/lpo-estimator.jpg": { "--p": "0 0" } as CSSProperties,
  "/projects/networxhub-catalog.png": {
    "--p": "0 100%",
    "--o": "0 100%",
    "--z": 2.6,
  } as CSSProperties,
};

function isPale(img: HTMLImageElement): boolean {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 8;
    const ctx = canvas.getContext("2d");
    if (!ctx) return false;
    ctx.drawImage(img, 0, 0, 8, 8);
    const { data } = ctx.getImageData(0, 0, 8, 8);
    let sum = 0;
    for (let i = 0; i < data.length; i += 4) {
      sum += data[i] + data[i + 1] + data[i + 2];
    }
    return sum / (64 * 3 * 255) > PALE;
  } catch {
    return false; // unreadable image: print it straight
  }
}

/**
 * One layer of a project picture. `ink` prints it in white and cobalt, with
 * pale interfaces as a negative so they become line-work; `live` is the
 * picture in full colour. Both use the same file.
 */
export default function Shot({
  src,
  mode,
  sizes,
  small = false,
  eager = false,
  fallback,
}: {
  src: string;
  mode: "ink" | "live";
  sizes: string;
  small?: boolean;
  eager?: boolean;
  /** Shown on solid cobalt when there is no picture. */
  fallback?: ReactNode;
}) {
  const [failed, setFailed] = useState<string>();
  const [seen, setSeen] = useState<{ src: string; photo: boolean; pale: boolean }>();

  if (!src || failed === src) {
    return (
      <div className="shot" data-empty="true">
        {fallback}
      </div>
    );
  }

  const known = seen?.src === src ? seen : undefined;
  const photo = known ? known.photo : guessKind(src) === "photo";
  const tone = known && (known.pale ? "negative" : "straight");

  return (
    <div
      className={`shot shot-${mode}`}
      data-photo={photo}
      data-tone={tone}
      style={(small ? SMALL : WIDE)[src]}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        onError={() => setFailed(src)}
        onLoad={(e) => {
          const img = e.currentTarget;
          if (!img.naturalWidth) return;
          const isPhoto = img.naturalWidth / img.naturalHeight < UI_RATIO;
          setSeen({
            src,
            photo: isPhoto,
            pale: mode === "ink" && !isPhoto && isPale(img),
          });
        }}
      />
    </div>
  );
}
