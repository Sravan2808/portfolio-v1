"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type BlurFadeInProps = {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  duration?: number;
  once?: boolean;
  yOffset?: number;
  blurPx?: number;
  inView?: boolean;
};

const BlurFadeIn = ({
  children,
  className,
  delayMs = 0,
  duration = 0.4,
  once = true,
  yOffset = 10,
  blurPx = 0,
  inView = true,
}: BlurFadeInProps) => {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  const hidden = { opacity: 0, y: yOffset, ...(blurPx && { filter: `blur(${blurPx}px)` }) };
  const visible = { opacity: 1, y: 0, ...(blurPx && { filter: "blur(0px)" }) };

  return (
    <motion.div
      className={cn(className)}
      initial={hidden}
      animate={inView ? undefined : visible}
      whileInView={inView ? visible : undefined}
      transition={{ duration, delay: delayMs / 1000, ease: [0.22, 1, 0.36, 1] }}
      viewport={inView ? { once, amount: "some", margin: "0px 0px 48px 0px" } : undefined}
    >
      {children}
    </motion.div>
  );
};

export default BlurFadeIn;
