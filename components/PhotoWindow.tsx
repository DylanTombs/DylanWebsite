"use client";

import { useState } from "react";

import { colors } from "@/lib/tokens";
import { WindowFrame } from "./WindowFrame";

interface PhotoWindowProps {
  readonly name: string;
  readonly images: readonly string[];
}

/** Photos in a browser-style frame, with previous/next controls. */
export function PhotoWindow({ name, images }: PhotoWindowProps) {
  const [photoIndex, setPhotoIndex] = useState(0);

  return (
    <div>
      <WindowFrame>
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "1.9",
            background: colors.bg.surface,
            overflow: "hidden",
          }}
        >
          {images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={`${name} photo ${i + 1}`}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: i === photoIndex ? 1 : 0,
                transition: "opacity 0.35s ease",
              }}
            />
          ))}
        </div>
      </WindowFrame>

      {images.length > 1 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            marginTop: 14,
          }}
        >
          <button
            onClick={() => setPhotoIndex((i) => (i - 1 + images.length) % images.length)}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: `1px solid ${colors.border.default}`,
              background: colors.pill.bg,
              color: colors.text.primary,
              fontSize: 14,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Previous photo"
          >
            ←
          </button>
          <div style={{ display: "flex", gap: 7 }}>
            {Array.from({ length: images.length }, (_, i) => (
              <button
                key={i}
                onClick={() => setPhotoIndex(i)}
                aria-label={`Photo ${i + 1}`}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: i === photoIndex ? colors.text.primary : colors.border.bright,
                  cursor: "pointer",
                  border: "none",
                  padding: 0,
                }}
              />
            ))}
          </div>
          <button
            onClick={() => setPhotoIndex((i) => (i + 1) % images.length)}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: `1px solid ${colors.border.default}`,
              background: colors.pill.bg,
              color: colors.text.primary,
              fontSize: 14,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Next photo"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
