"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Track = { title: string; link: string; playing: boolean; time: number };

export default function LastPlayed() {
  const bridge = useRef<HTMLAnchorElement>(null);
  const [desktop, setDesktop] = useState<Track | null>(null);
  const [feed, setFeed] = useState<Track | null>(null);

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

    const wide = window.matchMedia("(min-width: 1024px)");
    let request: AbortController | undefined;
    let timer: number | undefined;
    async function refresh() {
      window.clearTimeout(timer);
      request?.abort();
      if (!wide.matches || document.hidden) return;
      const controller = new AbortController();
      request = controller;
      try {
        const res = await fetch("/api/spotify", { cache: "no-store", signal: controller.signal });
        const data = res.ok ? await res.json() : null;
        if (!controller.signal.aborted) setFeed(data);
      } catch {
        if (!controller.signal.aborted) setFeed(null);
      } finally {
        if (!controller.signal.aborted) timer = window.setTimeout(refresh, 15000);
      }
    }
    wide.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    refresh();
    return () => {
      observer.disconnect();
      request?.abort();
      window.clearTimeout(timer);
      wide.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const track = desktop?.playing || !feed || (!feed.playing && desktop && desktop.time > feed.time)
    ? desktop : feed;

  return (
    <>
      <a hidden ref={bridge} aria-hidden="true" tabIndex={-1}><span /></a>
      <a
        href={track?.link ?? "https://open.spotify.com/"}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-8 hidden w-fit max-w-full items-center gap-2 text-sm text-secondary lg:flex"
      >
        <Image src="/spotify.svg" alt="Spotify" width={16} height={16} className="shrink-0" />
        <span
          aria-live="polite"
          className="peer relative min-w-0 truncate pb-0.5 empty:hidden after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-bottom-left after:scale-x-0 after:bg-secondary after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-reduce:after:transition-none"
        >{track && `${track.playing ? "Now Playing" : "Last Played"} — ${track.title}`}</span>
        <span className="hidden peer-empty:inline">
          No track available
        </span>
      </a>
    </>
  );
}
