"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

interface ScrollToTopProps {
  className?: string;
  showAfter?: number;
}

const ScrollToTop = ({ className, showAfter = 100 }: ScrollToTopProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > showAfter);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [showAfter]);

  const handleClick = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      data-pressed={pressed}
      onPointerDown={(event) => {
        if (event.pointerType === "touch") setPressed(true);
      }}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onLostPointerCapture={() => setPressed(false)}
      className={cn(
        // Base positioning — safe inset for all devices including phones with home indicators
        "fixed z-50 group cursor-pointer touch-manipulation select-none",
        "rounded-lg border border-stone-700 bg-foreground p-px text-[#ebebeb]",
        "daylight:border-[var(--edge,#dce0e7)] daylight:bg-white daylight:text-[var(--handle,#254f97)]",
        "bottom-[max(1rem,env(safe-area-inset-bottom,1rem))]",
        "right-[max(1rem,env(safe-area-inset-right,1rem))]",
        "size-10 sm:size-11 md:size-12",
        className,
      )}
      aria-label="Scroll to top"
      tabIndex={isVisible ? 0 : -1}
      initial={false}
      whileTap={isVisible && !reducedMotion ? { scale: 0.94 } : undefined}
      animate={{
        opacity: isVisible ? 1 : 0,
        y: isVisible || reducedMotion ? 0 : 8,
        scale: isVisible || reducedMotion ? 1 : 0.98,
        pointerEvents: isVisible ? "auto" : "none",
      }}
      transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
    >
      <span className="flex size-full items-center justify-center rounded-lg border-2 border-gray-600 daylight:border-[var(--guide,#b9cbe2)] group-hover:bg-current group-focus-visible:bg-current group-data-[pressed=true]:bg-current motion-safe:transition-colors motion-safe:duration-300 group-data-[pressed=true]:duration-0">
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 512 512"
          // Icon scales with button: 20px on mobile, 22px on sm, 24px on md+
          className="size-5 group-hover:text-black group-focus-visible:text-black group-data-[pressed=true]:text-black daylight:group-hover:text-white daylight:group-focus-visible:text-white daylight:group-data-[pressed=true]:text-white motion-safe:transition-colors motion-safe:duration-300 group-data-[pressed=true]:duration-0 sm:size-[22px] md:size-6"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="48"
            d="m112 244 144-144 144 144M256 120v292"
          />
        </svg>
      </span>
    </motion.button>
  );
};

export default ScrollToTop;
