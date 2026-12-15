"use client";

import { Signature } from "@/components/signature";
import BlurFadeIn from "@/components/BlurFadeIn";

export default function Footer() {
  return (
    <BlurFadeIn className="footer-grid">
      <footer className="home-footer">
        <div className="flex items-center justify-center gap-1">
          Designed by <Signature text="Sravan Surya" fontSize={5} inView once color="currentColor" />
        </div>
        <div aria-hidden="true" className="wordmark">SRVN</div>
      </footer>
    </BlurFadeIn>
  );
}
