"use client";

import Image from "next/image";
import { Headphones } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Track = { title: string; link: string; playing: boolean; time: number };

export default function LastPlayed() {
  const bridge = useRef<HTMLAnchorElement>(null);
  const [desktop, setDesktop] = useState<Track | null>(null);
  const [result, setFeed] = useState<Track | null | "loading" | "error">("loading");

  useEffect(() => {
    // EchoFlow 0.4 writes both text and href. Keep them separate from the
    // displayed link so an idle extension cannot overwrite a live phone song.
    const anchor = bridge.current!;
    const label = anchor.querySelector("span")!;
    label.dataset.echoflowPlayer = "";
    let lastActive = 0;
    let lastTitle = "";
    const observer = new MutationObserver(() => {
      const match = label.textContent?.match(/^(Now Playing|Last Played) — (.+)$/);
      if (!match || !anchor.href.startsWith("https://open.spotify.com/")) {
        setDesktop(null);
        return;
      }
      const playing = match[1] === "Now Playing";
      if (playing) {
        lastActive = Date.now();
        lastTitle = match[2];
      }
      setDesktop({ title: match[2], link: anchor.href, playing,
        time: match[2] === lastTitle ? lastActive : 0 });
    });
    observer.observe(anchor, { childList: true, subtree: true, attributeFilter: ["href"] });

    let request: AbortController | undefined;
    let timer: number | undefined;
    async function refresh() {
      window.clearTimeout(timer);
      request?.abort();
      if (document.hidden) return;
      const controller = new AbortController();
      request = controller;
      try {
        const res = await fetch("/api/spotify", { cache: "no-store", signal: controller.signal });
        if (!res.ok) throw new Error("Music feed unavailable");
        const data = await res.json();
        if (!controller.signal.aborted) setFeed(data);
      } catch {
        // A failed poll cannot confirm that the previous song is still playing.
        if (!controller.signal.aborted) {
          setFeed(previous => {
            if (!previous || typeof previous === "string") return "error";
            return previous.playing ? { ...previous, playing: false } : previous;
          });
        }
      } finally {
        if (!controller.signal.aborted) timer = window.setTimeout(refresh, 15000);
      }
    }
    document.addEventListener("visibilitychange", refresh);
    refresh();
    return () => {
      observer.disconnect();
      request?.abort();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const feed = typeof result === "string" ? null : result;
  const track = desktop?.playing || !feed || (!feed.playing && desktop && desktop.time > feed.time)
    ? desktop : feed;

  return (
    <>
      <a hidden ref={bridge} aria-hidden="true" tabIndex={-1}><span /></a>
      {track ? (
        <a
          href={track.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 flex w-fit max-w-full items-center gap-2 text-sm text-secondary sm:mt-8"
        >
          <Image src="/spotify.svg" alt="Spotify" width={16} height={16} className="shrink-0" />
          <span
            aria-live="polite"
            className="relative min-w-0 truncate pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-bottom-left after:scale-x-0 after:bg-secondary after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-reduce:after:transition-none"
          >
            {track.playing ? "Now Playing" : "Last Played"} — {track.title}
          </span>
        </a>
      ) : (
        <div role="status" className="mt-6 flex min-w-0 items-center gap-2 text-sm text-neutral-400 sm:mt-8">
          <span className="truncate pb-0.5">
            {result === "loading" ? "Checking playback…" :
              result === "error" ? "Music status unavailable" : "Not listening to music right now"}
          </span>
          <Headphones size={16} aria-hidden="true" className={result === null ? "shrink-0" : "order-first shrink-0"} />
        </div>
      )}
    </>
  );
}
