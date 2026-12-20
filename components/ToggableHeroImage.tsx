"use client";

import { imageUrl } from "@/lib/media";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogImage,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogClose,
} from "@/components/motion-primitives/morphing-dialog";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import { Printer } from "lucide-react";
import Time from "@/components/Time";

import { FlipWords } from "@/components/ui/flip-words";
import VisitorCount from "./VisitorsCount";
import MascotOverlay from "@/components/MascotOverlay";

// The preview is at most 112 CSS pixels wide, including on high-density screens.
const thumbnail = (url: string) =>
  url.replace("/upload/", "/upload/f_auto,q_auto,w_336,c_limit/");

const size = 336;

async function loadPortrait(base: string, overlay: string) {
  const layer = async (url: string) => {
    const image = new Image();
    image.src = thumbnail(url);
    await image.decode();
    return image;
  };
  const [photo, detail] = await Promise.all([layer(base), layer(overlay).catch(() => null)]);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx?.drawImage(photo, 0, 0, size, size);
  if (detail) ctx?.drawImage(detail, 0, 0, size, size);
  return canvas;
}

function drawGlitch(ctx: CanvasRenderingContext2D, from: HTMLCanvasElement, to: HTMLCanvasElement, t: number) {
  const beat = Math.floor(t * 12);
  const strength = Math.sin(Math.PI * t) ** 1.6;
  // Wrap each horizontal strip at the edge so the portrait stays filled.
  for (let y = 0, n = 0; y < size; n++) {
    const height = Math.min(size - y, 5 + (n * 17) % 29);
    const seed = Math.sin(n * 13 + beat * 1.3);
    const x = Math.round(strength * seed * (n % 4 ? 44 : 98));
    const source = t > 0.44 + 0.16 * Math.sin(n * 74) ? to : from;
    ctx.drawImage(source, 0, y, size, height, x, y, size, height);
    if (x) ctx.drawImage(source, 0, y, size, height, x > 0 ? x - size : x + size, y, size, height);
    if (Math.abs(seed) > 0.8) {
      ctx.fillStyle = "rgba(125,221,255," + strength * 0.23 + ")";
      ctx.fillRect(0, y, size, 2);
    }
    y += height;
  }
}

const ToggableHeroImage = () => {
  const [isFirst, setIsFirst] = useState<boolean>(true);

  const glitch = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const switching = useRef(false);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const reduced = useReducedMotion();
  const transition = {
    duration: reduced ? 0 : 0.38,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  const currentImage = isFirst
    ? imageUrl("/images/hero2-base.jpg")
    : imageUrl("/images/hero1-base.jpg");
  const currentOverlay = isFirst
    ? imageUrl("/images/hero2-shine.png")
    : imageUrl("/images/hero1-lighter.png");
  const preview = thumbnail(currentImage);
  preload(preview, { as: "image", fetchPriority: "high" });

  async function switchPortrait() {
    if (switching.current) return;
    switching.current = true;
    const next = isFirst ? "hero1" : "hero2";
    const base = imageUrl(`/images/${next}-base.jpg`);
    const overlay = imageUrl(isFirst ? "/images/hero1-lighter.png" : "/images/hero2-shine.png");
    try {
      const [from, to] = await Promise.all([
        reduced ? null : loadPortrait(currentImage, currentOverlay).catch(() => null),
        loadPortrait(base, overlay),
      ]);
      const canvas = glitch.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (ctx && from && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const start = performance.now();
        const render = (now: number) => {
          const t = (now - start) / 390;
          if (t >= 1) {
            canvas.hidden = true;
            return;
          }
          drawGlitch(ctx, from, to, t);
          frame.current = requestAnimationFrame(render);
        };
        cancelAnimationFrame(frame.current);
        canvas.hidden = false;
        render(start);
      }
      setIsFirst(!isFirst);
    } catch {
      // Keep the current portrait on a failed download.
    } finally {
      switching.current = false;
    }
  }

  return (
    <>
      <MorphingDialog>
        <div className="flex shrink-0 self-center items-center justify-center rounded-2xl border border-[var(--line)] p-[3px] sm:self-start">
          <MorphingDialogTrigger className="relative flex size-20 cursor-pointer overflow-hidden rounded-[14px] max-[350px]:size-16 min-[390px]:size-24 sm:size-28">
            <MorphingDialogImage
              key={`trigger-${currentImage}`}
              className="block h-full w-full rounded-xl object-cover"
              src={preview}
              alt="Hero"
            />
            <MascotOverlay src={thumbnail(currentOverlay)} />
            <canvas
              hidden
              aria-hidden="true"
              ref={glitch}
              width={size}
              height={size}
              className="pointer-events-none absolute inset-0 size-full motion-reduce:hidden"
            />
          </MorphingDialogTrigger>
          <MorphingDialogContainer>
            <MorphingDialogContent className="relative aspect-square w-[min(300px,calc(100vw-2rem),calc(100dvh-2rem))] overflow-hidden rounded-3xl shadow-xl sm:w-[min(500px,calc(100vw-2rem),calc(100dvh-2rem))]">
              <MorphingDialogImage
                key={`content-${currentImage}`}
                src={currentImage}
                alt="Hero"
                className="w-full h-full object-cover"
              />
              <MorphingDialogClose className="text-white drop-shadow-md z-50 bg-black/20 p-2 rounded-full hover:bg-black/40 transition" />
            </MorphingDialogContent>
          </MorphingDialogContainer>
        </div>
      </MorphingDialog>

      <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto_auto] grid-rows-[auto_auto_auto] items-center gap-x-1 gap-y-0.5 sm:grid-rows-[auto_1fr_auto] sm:gap-x-2">
        <div className="col-span-2 col-start-1 row-start-1 flex min-w-0 items-center gap-1 sm:col-span-1">
          <button
            type="button"
            data-type="glitch"
            aria-label="Switch profile picture"
            onClick={switchPortrait}
            className="-ml-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition hover:bg-white/5 hover:text-white active:scale-95"
          >
            <motion.span
              initial={false}
              animate={{ rotate: isFirst ? 0 : 180 }}
              transition={transition}
              aria-hidden="true"
            >
              <span className="home-icon swap" />
            </motion.span>
          </button>
          <a
            href="https://x.com/SS19732004"
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 truncate text-xs text-[var(--handle)] underline-offset-4 hover:underline sm:text-sm"
          >
            @ss19732004
          </a>
        </div>
        <div className="col-start-3 row-start-2 justify-self-end sm:col-start-2 sm:row-start-1">
          <Time />
        </div>
        <div className="col-start-3 row-start-1 flex items-center justify-self-end [&>button]:size-10">
          <Link
            href="/learning"
            aria-label="Open daily learning journal"
            title="What I’m learning"
            className="journal-icon grid size-10 touch-manipulation place-items-center rounded-full motion-safe:transition motion-safe:active:scale-95"
          >
            <Printer size={19} strokeWidth={1.8} aria-hidden />
          </Link>
          <ThemeToggle />
        </div>
        <h1 className="col-span-2 col-start-1 row-start-2 min-w-0 text-xl leading-tight font-bold max-[350px]:text-[17px] min-[390px]:text-2xl sm:col-span-full sm:text-3xl">
          Sravan Surya
        </h1>
        <div className="relative col-span-2 col-start-1 row-start-3 min-w-0 overflow-hidden text-xs leading-5 min-[390px]:text-sm sm:mt-1 sm:text-base">
          <FlipWords
            className="px-0 text-[var(--profile-muted)]"
            words={["Full Stack Developer", "Designer", "Engineer"]}
          />
        </div>
        <div className="col-start-3 row-start-3 justify-self-end">
          <VisitorCount />
        </div>
      </div>
    </>
  );
};

export default ToggableHeroImage;
