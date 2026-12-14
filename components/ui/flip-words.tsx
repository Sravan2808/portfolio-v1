"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export const FlipWords = ({
  words,
  duration = 3000,
  className,
}: {
  words: string[];
  duration?: number;
  className?: string;
}) => {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (words.length < 2 || reduced) return;
    const timer = window.setInterval(() => {
      setIndex(current => (current + 1) % words.length);
    }, duration);
    return () => window.clearInterval(timer);
  }, [duration, words.length, reduced]);

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={words[index]}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8, position: "absolute" }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className={cn("relative inline-block", className)}
      >
        {words[index]}
      </motion.div>
    </AnimatePresence>
  );
};
