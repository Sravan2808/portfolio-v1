"use client";

import { motion, useReducedMotion } from "motion/react";
import { Signature } from "@/components/signature";
import BlurFadeIn from "@/components/BlurFadeIn";

export default function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <BlurFadeIn className="footer-grid">
      <footer className="home-footer">
        <div className="flex items-center justify-center gap-1">
          Designed by <Signature text="Sravan Surya" fontSize={5} inView once color="currentColor" />
        </div>
        <motion.div
          aria-hidden="true"
          className="wordmark"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 48 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reducedMotion ? 0 : 0.85, ease: "easeOut" }}
          >
            SRVN
          </motion.div>
        </motion.div>
      </footer>
    </BlurFadeIn>
  );
}
