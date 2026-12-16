"use client";

import { usePathname } from "next/navigation";
import { useState, type AnimationEvent } from "react";
import styles from "./PortfolioIntro.module.css";
import circle from "./circle-preview/circle.module.css";

// Select the intro before first paint, once per document load.
const selectIntro = `
  try {
    const key = "portfolio:lastIntro";
    const next = sessionStorage.getItem(key) === "panels" ? "circle" : "panels";
    document.currentScript.parentElement.dataset.intro = next;
    sessionStorage.setItem(key, next);
  } catch {
    // CSS defaults to the panels when session storage is unavailable.
  }
`;

export default function PortfolioIntro() {
  const path = usePathname();
  const [entering, setEntering] = useState(path === "/");
  if (!entering) return null;

  function finish(event: AnimationEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget && !event.nativeEvent.pseudoElement) {
      setEntering(false);
    }
  }

  return (
    <div aria-hidden="true" className={styles.intro} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: selectIntro }} />
      <div className={styles.curtain} onAnimationEnd={finish}>
        <span className={styles.monogram} />
      </div>
      <div className={circle.stage} data-variant="circle" onAnimationEnd={finish}><div className={circle.disc} /></div>
    </div>
  );
}
