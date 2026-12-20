"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import type { LearningEntry } from "@/lib/learning";
import JournalImage from "./JournalImage";
import styles from "./LearningPrinter.module.css";

const formatDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

type Props = {
  entries: LearningEntry[] | null;
  initialIndex: number;
};

export default function LearningPrinter({ entries, initialIndex }: Props) {
  const roll = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(initialIndex);
  const total = entries?.length ?? 0;

  useLayoutEffect(() => {
    const paper = roll.current;
    if (!paper) return;
    const selected = paper.children[initialIndex] as HTMLElement | undefined;
    paper.scrollTo({ top: selected?.offsetTop ?? 0, behavior: "instant" });
  }, [initialIndex, entries]);

  function jump(next: number) {
    const paper = roll.current;
    const target = paper?.children[next] as HTMLElement | undefined;
    if (!paper || !target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    paper.scrollTo({ top: target.offsetTop, behavior: reduced ? "instant" : "smooth" });
    window.history.replaceState(null, "", "/learning?date=" + entries?.[next].date);
  }

  function restart() {
    const paper = roll.current;
    if (!paper) return;
    paper.scrollTo({ top: 0, behavior: "instant" });
    window.scrollTo({ top: 0, behavior: "instant" });
    setIndex(0);
    window.history.replaceState(null, "", "/learning");

    // The feed animation only exists when motion is enabled.
    for (const animation of paper.getAnimations()) {
      animation.currentTime = 0;
      animation.play();
    }
  }

  function trackPosition() {
    const paper = roll.current;
    if (!paper || total < 2) return;
    let current = 0;
    for (const article of paper.children) {
      if (!(article instanceof HTMLElement) || article.offsetTop > paper.scrollTop + 1) break;
      current++;
    }
    setIndex(Math.max(0, current - 1));
  }

  return (
    <div className={styles.panel}>
      <div className={styles.printer}>
        {total > 0 && (
          <button type="button" className={styles.restart} onClick={restart}>
            <RotateCcw size={14} aria-hidden /> Restart
          </button>
        )}
      </div>
      <div className={styles.slot}>
        <div ref={roll} className={styles.roll} onScroll={trackPosition}
          role="region" aria-label="Learning journal" tabIndex={0}>
          {entries?.length ? entries.map(entry => (
            <article className={styles.paper} key={entry.date}>
              <div className={styles.stamp}>
                <span>Daily log</span>
                <time dateTime={entry.date}>{formatDate.format(new Date(entry.date))}</time>
              </div>
              <h2>{entry.topic}</h2>
              <p className="whitespace-pre-wrap">{entry.note}</p>
              {entry.imageUrl && <JournalImage src={entry.imageUrl} alt={entry.imageAlt || entry.topic} />}
            </article>
          )) : (
            <article className={styles.paper}>
              <p className="text-center">{entries === null ? "The journal is temporarily unavailable." : "My first entry is coming soon."}</p>
            </article>
          )}
          <footer>Have a nice day!</footer>
        </div>
      </div>
      {total > 1 && (
        <nav aria-label="Learning entries" className={styles.controls}>
          <button disabled={index === total - 1} onClick={() => jump(index + 1)}><ChevronLeft size={16} /> Older</button>
          <span aria-live="polite">{index + 1} / {total}</span>
          <button disabled={index === 0} onClick={() => jump(index - 1)}>Newer <ChevronRight size={16} /></button>
        </nav>
      )}
    </div>
  );
}
