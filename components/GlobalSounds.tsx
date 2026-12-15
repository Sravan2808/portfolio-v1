"use client";

import { useEffect } from "react";

export function GlobalSounds() {
  useEffect(() => {
    // Preload audio objects with URL-encoded spaces
    const clickSound = new Audio("/audio/mixkit-plastic-bubble-click-1124.wav");
    const whooshSound = new Audio("/audio/Whoosh%202.mp3");
    const glitchSound = new Audio("/audio/small-electric-glitch.wav");

    // Setting volume explicitly if needed, optional
    clickSound.volume = 0.15;
    whooshSound.volume = 0.5;
    glitchSound.volume = 0.5;

    // Ensure files are fully preloaded for zero latency
    clickSound.preload = "auto";
    whooshSound.preload = "auto";
    glitchSound.preload = "auto";

    const playSound = (sound: HTMLAudioElement) => {
      // Clone the node so rapid consecutive clicks don't cut each other off
      const clone = sound.cloneNode() as HTMLAudioElement;
      clone.volume = sound.volume;
      clone.play().catch((e) => {
        // Autoplay policy might block sound if the user hasn't interacted with the page yet
        console.warn("Sound could not be played:", e);
      });
    };

    const handleHover = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const button = event.target.closest('[data-hover-sound="bubble"]');
      if (!button || (event.relatedTarget instanceof Node && button.contains(event.relatedTarget))) return;
      playSound(clickSound);
    };

    const handleInteraction = (e: MouseEvent) => {
      let target = e.target as HTMLElement | null;
      let shouldPlayClick = false;
      let shouldPlayWhoosh = false;
      let shouldPlayGlitch = false;

      // Bubble up to check for specific elements or styles
      while (target && target !== document.body) {
        if (target.closest('[data-type="project"], [data-type="blog"], a[href^="/blog/"], a[href*="/Blogs"], a[href*="/Projects"], a[href*="/ViewProject/"]')) {
          playSound(clickSound);
          return;
        }

        const isGlitch = target.closest('[data-type="glitch"]');
        const usesWhoosh = target.closest('[data-type="whoosh"]');

        if (isGlitch) {
          shouldPlayGlitch = true;
          shouldPlayClick = false;
          break;
        } else if (usesWhoosh) {
          shouldPlayWhoosh = true;
          shouldPlayClick = false; // Override default click
          break;
        }

        // Check if cursor is pointer via computed style
        if (target instanceof Element) {
          const style = window.getComputedStyle(target);
          if (
            style.cursor === "pointer" ||
            target.tagName === "A" ||
            target.tagName === "BUTTON"
          ) {
            shouldPlayClick = true;
          }
        }

        target = target.parentElement;
      }

      if (shouldPlayGlitch) {
        playSound(glitchSound);
      } else if (shouldPlayWhoosh) {
        playSound(whooshSound);
      } else if (shouldPlayClick) {
        playSound(clickSound);
      }
    };

    // Trigger on mousedown instead of click for instant feedback
    document.addEventListener("mousedown", handleInteraction);
    document.addEventListener("pointerover", handleHover);

    return () => {
      document.removeEventListener("mousedown", handleInteraction);
      document.removeEventListener("pointerover", handleHover);
    };
  }, []);

  return null;
}
