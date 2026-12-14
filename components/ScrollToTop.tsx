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
      className={cn(
        // Base positioning — safe inset for all devices including phones with home indicators
        "fixed z-50 group",
        "bottom-[max(1rem,env(safe-area-inset-bottom,1rem))]",
        "right-[max(1rem,env(safe-area-inset-right,1rem))]",
        // Slightly larger tap target on small screens, then grows on sm+
        "w-10 h-10",
        "sm:w-11 sm:h-11",
        "md:w-12 md:h-12",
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
      <div
        className={cn(
          "flex h-full w-full cursor-pointer items-center justify-center",
          "rounded-[8px] border border-border",
          "bg-nonHover group-hover:bg-current group-focus-visible:bg-current motion-safe:transition-colors",
          // Tap highlight removed on touch devices to avoid sticky highlight
          "touch-manipulation select-none",
        )}
      >
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 512 512"
          // Icon scales with button: 20px on mobile, 22px on sm, 24px on md+
          className="h-5 w-5 text-background group-hover:text-black group-focus-visible:text-black motion-safe:transition-colors sm:h-[22px] sm:w-[22px] md:h-6 md:w-6"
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
      </div>
    </motion.button>
  );
};

export default ScrollToTop;
