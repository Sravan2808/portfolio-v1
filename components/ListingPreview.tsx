"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useState, type ReactNode } from "react";
import styles from "./ListingPreview.module.css";

type Preview = { src: string; left: number; top: number; width: number };

function placePreview(card: DOMRect, src: string): Preview {
  const gap = 16;
  const right = window.innerWidth - card.right;
  const side = Math.max(card.left, right);
  const above = card.top;
  const below = window.innerHeight - card.bottom;

  if (side >= 272) {
    const width = Math.min(420, side - gap * 2, window.innerHeight - gap * 2);
    const left =
      right >= card.left ? card.right + gap : card.left - gap - width;
    const center = Math.max(
      gap + width / 2,
      Math.min(
        card.top + card.height / 2,
        window.innerHeight - gap - width / 2,
      ),
    );
    return { src, width, left, top: center };
  }

  const width = Math.min(
    380,
    window.innerWidth - gap * 2,
    Math.max(above, below) - gap * 2,
  );
  return {
    src,
    width,
    left: (window.innerWidth - width) / 2,
    top:
      above > below
        ? card.top - gap - width / 2
        : card.bottom + gap + width / 2,
  };
}

export default function ListingPreview({
  images,
  children,
  className,
}: {
  images: string[];
  children: ReactNode;
  className: string;
}) {
  const [preview, setPreview] = useState<Preview | null>(null);

  useEffect(() => {
    if (!preview) return;
    const dismiss = () => setPreview(null);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", dismiss, { passive: true });
    window.addEventListener("resize", dismiss);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("resize", dismiss);
    };
  }, [preview]);

  return (
    <div
      className={className + (preview ? " " + styles.active : "")}
      aria-live="polite"
      onPointerOver={(event) => {
        if (
          event.pointerType !== "mouse" ||
          !window.matchMedia("(hover: hover) and (pointer: fine)").matches
        )
          return;
        const card = (event.target as Element).closest<HTMLElement>(
          "[data-type]",
        );
        if (!card || card.parentElement !== event.currentTarget) {
          setPreview(null);
          return;
        }
        if (
          event.relatedTarget instanceof Node &&
          card.contains(event.relatedTarget)
        )
          return;
        const src =
          images[Array.from(event.currentTarget.children).indexOf(card)];
        if (src) setPreview(placePreview(card.getBoundingClientRect(), src));
      }}
      onPointerLeave={() => setPreview(null)}
      onPointerDown={() => setPreview(null)}
    >
      {children}
      {preview &&
        preview.width >= 140 &&
        createPortal(
          <div
            aria-hidden="true"
            className={styles.preview}
            key={preview.src}
            style={{
              left: preview.left,
              top: preview.top,
              width: preview.width,
            }}
          >
            <Image
              src={preview.src}
              width={800}
              height={800}
              alt=""
              unoptimized
              loading="eager"
              className="block w-full h-auto rounded-xl object-contain"
              style={{ maxHeight: preview.width }}
            />
          </div>,
          document.body,
        )}
    </div>
  );
}
