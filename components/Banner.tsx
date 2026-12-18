"use client";

import Image from "next/image";
import { memo, useEffect, useRef, useState } from "react";

const r = (a: number, b: number) => a + Math.random() * (b - a);

type Star = { left: number; top: number; size: number; d: number; w: number };
type Petal = { top: number; size: number; dur: number; delay: number; dy: number; sw: number };

// Positions and widths follow the artwork. Phase staggers the clouds on first paint.
const CLOUDS = [
  { top: 22, width: 20, seconds: 94, phase: 0.45 },
  { top: 37, width: 29, seconds: 112, phase: 0.75 },
  { top: 13, width: 13, seconds: 73, phase: 0.86 },
  { top: 31, width: 15, seconds: 86, phase: 0.09 },
];

function Banner({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);

  const [stars, setStars] = useState<Star[]>([]);
  const [petals, setPetals] = useState<Petal[]>([]);
  const [width, setWidth] = useState(0);

  // Random values are created after mount so server and client HTML match.
  useEffect(() => {
    const id = window.setTimeout(() => {
      setStars(
        Array.from({ length: 70 }, () => ({
          left: r(0, 100),
          top: r(0, 60),
          size: r(1, 2.4),
          d: r(2, 6),
          w: r(0, 6),
        }))
      );
      setPetals(
        Array.from({ length: 16 }, () => ({
          top: r(0, 70),
          size: r(5, 11),
          dur: r(14, 28),
          delay: r(0, 28),
          dy: r(40, 150),
          sw: r(8, 26),
        }))
      );
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Track the banner width so petals and clouds always cross the full banner.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(Math.round(el.offsetWidth)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // All motion uses the Web Animations API, so no extra CSS or Tailwind config is needed.
  useEffect(() => {
    if (!width || !stars.length || !petals.length) return;
    const banner = rootRef.current;
    if (!banner) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const anims: Animation[] = [];
    const opts = (ms: number, delayMs: number, easing = "linear"): KeyframeAnimationOptions => ({
      duration: ms,
      delay: delayMs,
      iterations: Infinity,
      easing,
      fill: "both",
    });

    Array.from(starsRef.current?.children ?? []).forEach((el, i) => {
      const s = stars[i];
      if (!s) return;
      anims.push(
        el.animate([{ opacity: 0.15 }, { opacity: 1 }, { opacity: 0.15 }], opts(s.d * 1000, -s.w * 1000, "ease-in-out"))
      );
    });

    Array.from(cloudsRef.current?.children ?? []).forEach((el, i) => {
      const c = CLOUDS[i];
      anims.push(
        el.animate(
          [{ transform: "translateX(-110%)" }, { transform: `translateX(${width + 10}px)` }],
          opts(c.seconds * 1000, -c.phase * c.seconds * 1000)
        )
      );
    });

    const D = width + 40;
    Array.from(petalsRef.current?.children ?? []).forEach((el, i) => {
      const p = petals[i];
      if (!p) return;
      anims.push(
        el.animate(
          [
            { transform: "translate(0px,0px) rotate(0deg)" },
            { transform: `translate(${-D * 0.25}px,${p.dy * 0.25 + p.sw}px) rotate(120deg)` },
            { transform: `translate(${-D * 0.5}px,${p.dy * 0.5 - p.sw}px) rotate(240deg)` },
            { transform: `translate(${-D * 0.75}px,${p.dy * 0.75 + p.sw}px) rotate(360deg)` },
            { transform: `translate(${-D}px,${p.dy}px) rotate(480deg)` },
          ],
          opts(p.dur * 1000, -p.delay * 1000)
        )
      );
    });

    let visible = false;
    const syncPlayback = () => {
      const play = visible && !document.hidden && !reduced.matches;
      anims.forEach(animation => play ? animation.play() : animation.pause());
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(banner);
    reduced.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      anims.forEach(animation => animation.cancel());
    };
  }, [stars, petals, width]);

  return (
    <header
      ref={rootRef}
      aria-label="A samurai resting in a field of flowers"
      className={`banner relative overflow-hidden ${className}`}
    >
      {/* sky */}
      <div className="night-sky absolute inset-0 bg-[linear-gradient(#060d2c,#203e7e,#9a7bb2)]" />

      {/* stars */}
      <div ref={starsRef} className="night-sky absolute inset-0">
        {stars.map((s, i) => (
          <i
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, opacity: 0.15 }}
          />
        ))}
      </div>

      {/* clouds */}
      <div ref={cloudsRef} className="banner-clouds absolute inset-0">
        {CLOUDS.map((c, i) => (
          <i
            key={i}
            className="absolute left-0 aspect-[15/1] rounded-full bg-current blur-[2px]
              before:absolute before:bottom-[25%] before:left-[19%] before:h-[155%] before:w-[63%] before:rounded-full before:bg-inherit
              after:absolute after:bottom-[30%] after:left-[37%] after:h-[210%] after:w-[30%] after:rounded-full after:bg-inherit"
            style={{ top: `${c.top}%`, width: `${c.width}%`, transform: "translateX(-110%)" }}
          />
        ))}
      </div>

      {/* samurai + hill */}
      <Image
        src="/home/samurai-dark.png"
        alt=""
        fill
        unoptimized
        sizes="(max-width: 768px) 100vw, 728px"
        className="night-sky z-[2] object-cover object-bottom sm:object-[50%_80%]"
      />

      {/* petals */}
      <div ref={petalsRef} className="pointer-events-none absolute inset-0 z-[3]">
        {petals.map((p, i) => (
          <i
            key={i}
            className="banner-petal absolute -right-4 rounded-[100%_0_100%_0] opacity-90"
            style={{ top: `${p.top}%`, width: p.size, height: p.size * 0.65 }}
          />
        ))}
      </div>

    </header>
  );
}

export default memo(Banner);
