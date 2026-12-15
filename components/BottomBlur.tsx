"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function BottomBlur() {
  const end = useRef<HTMLDivElement>(null);
  const mask = useRef<HTMLDivElement>(null);
  const home = usePathname() === "/";

  useEffect(() => {
    const layer = mask.current;
    const marker = end.current;
    if (!layer || !marker) return;

    // Clear the full signature area on the homepage and the last row elsewhere.
    const observer = new IntersectionObserver(
      ([entry]) => {
        layer.style.opacity = entry.isIntersecting ? "0" : "1";
      },
      { rootMargin: home ? "0px 0px 250px" : "0px 0px 40px" },
    );
    observer.observe(marker);
    return () => observer.disconnect();
  }, [home]);

  return (
    <>
      <div ref={end} aria-hidden="true" className="h-0" />
      <div
        ref={mask}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[min(7svh,48px)] bg-black/5 opacity-0 backdrop-blur-[3px] transition-opacity duration-300 md:h-[min(9svh,76px)] md:backdrop-blur-[5px] motion-reduce:transition-none"
        style={{ maskImage: "linear-gradient(to bottom, transparent, #0004 40%, black)" }}
      />
    </>
  );
}
