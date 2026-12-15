"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

// The saved theme is only available after hydration.
const subscribe = () => () => {};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const dark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-[var(--primary)]"
      aria-label="Toggle dark mode"
      aria-pressed={mounted ? dark : undefined}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      <span aria-hidden="true" className="home-icon bulb" />
    </button>
  );
}
