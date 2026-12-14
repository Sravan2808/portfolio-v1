"use client";

import { imageUrl } from "@/lib/media";
import { useState } from "react";
import { preload } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogImage,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogClose,
} from "@/components/motion-primitives/morphing-dialog";
import { MdLoop } from "react-icons/md";
import Time from "@/components/Time";
import { CiStopwatch } from "react-icons/ci";
import { FlipWords } from "@/components/ui/flip-words";
import VisitorCount from "./VisitorsCount";
import MascotOverlay from "@/components/MascotOverlay";

// The preview is at most 112 CSS pixels wide, including on high-density screens.
const thumbnail = (url: string) =>
  url.replace("/upload/", "/upload/f_auto,q_auto,w_336,c_limit/");

const ToggableHeroImage = () => {
  const [isFirst, setIsFirst] = useState<boolean>(true);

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
    const next = isFirst ? "hero1" : "hero2";
    const base = imageUrl(`/images/${next}-base.jpg`);
    const overlay = imageUrl(isFirst ? "/images/hero1-lighter.png" : "/images/hero2-shine.png");
    // Keep the previous portrait visible until the replacement is ready.
    const decode = (url: string) => {
      const image = new Image();
      image.src = thumbnail(url);
      return image.decode();
    };
    try {
      await Promise.all([decode(base), decode(overlay).catch(() => {})]);
      setIsFirst(!isFirst);
    } catch {
      // Keep the current portrait on a failed download.
    }
  }

  return (
    <>
      <MorphingDialog>
        <div className="flex shrink-0 self-start items-center justify-center rounded-2xl border border-white/20 p-1">
          <MorphingDialogTrigger className="relative flex size-20 cursor-pointer overflow-hidden rounded-xl min-[390px]:size-24 sm:size-28">
            <AnimatePresence initial={false}>
              <motion.div
                key={currentImage}
                initial={{ opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={transition}
                className="absolute inset-0"
              >
                <div className="relative h-full w-full">
                  <MorphingDialogImage
                    key={`trigger-${currentImage}`}
                    className="block h-full w-full rounded-xl object-cover"
                    src={preview}
                    alt="Hero"
                  />
                  <MascotOverlay src={thumbnail(currentOverlay)} />
                </div>
              </motion.div>
            </AnimatePresence>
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

      <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_1fr_auto] items-center gap-x-2 pb-1 sm:pb-2">
        <div className="col-span-2 flex items-center gap-1">
          <button
            type="button"
            data-type="glitch"
            aria-label="Switch profile picture"
            title="Switch profile picture"
            onClick={switchPortrait}
            className="-ml-2 flex size-8 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition hover:bg-white/5 hover:text-white active:scale-95"
          >
            <motion.span
              initial={false}
              animate={{ rotate: isFirst ? 0 : 180 }}
              transition={transition}
              aria-hidden="true"
            >
              <MdLoop size={18} />
            </motion.span>
          </button>
          <a
            href="https://x.com/SS19732004"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-neutral-300 underline-offset-4 hover:text-white hover:underline sm:text-sm"
          >
            @ss19732004
          </a>
          <div className="ml-auto flex items-center gap-1 text-neutral-400 max-[360px]:text-xs max-[360px]:[&>div]:text-xs">
            <CiStopwatch size={17} aria-hidden="true" className="hidden min-[390px]:block" />
            <Time />
          </div>
        </div>
        <h1 className="col-span-2 self-end text-xl leading-tight font-bold min-[390px]:text-2xl sm:text-3xl">
          Sravan Surya
        </h1>
        <div className="relative min-w-0 overflow-hidden text-xs leading-5 min-[390px]:text-sm sm:mt-1 sm:text-base">
          <FlipWords
            className="px-0 text-neutral-400"
            words={["Full Stack Developer", "Designer", "Engineer"]}
          />
        </div>
        <div className="justify-self-end self-end">
          <VisitorCount />
        </div>
      </div>
    </>
  );
};

export default ToggableHeroImage;
