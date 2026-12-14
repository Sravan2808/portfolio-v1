"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { FaRegEye } from "react-icons/fa6";

const cacheKey = "portfolio:visitorCount";
const subscribe = () => () => {};
const serverCount = () => null;

function cachedCount() {
  try {
    const value = localStorage.getItem(cacheKey);
    return value && /^\d+$/.test(value) ? Number(value) : null;
  } catch {
    return null;
  }
}

// Share the request across remounts so a first visit only increments once.
let pending: Promise<number> | undefined;
function refreshCount() {
  if (pending) return pending;
  let seen = false;
  try {
    seen = localStorage.getItem("visited") === "1";
  } catch {}

  pending = fetch("/api/visits", { method: seen ? "GET" : "POST" })
    .then(async res => {
      if (!res.ok) throw new Error("Visits request failed");
      const { count } = await res.json();
      if (!Number.isSafeInteger(count) || count < 0) throw new Error("Invalid count");
      try {
        localStorage.setItem("visited", "1");
        localStorage.setItem(cacheKey, String(count));
      } catch {}
      return count as number;
    })
    .finally(() => { pending = undefined; });
  return pending;
}

export default function VisitorCount() {
  const cached = useSyncExternalStore(subscribe, cachedCount, serverCount);
  const [live, setLive] = useState<number | null>(null);
  const count = live ?? cached;

  useEffect(() => {
    refreshCount().then(setLive).catch(() => {});
  }, []);

  return (
    <p
      className="flex items-center gap-1.5 text-xs text-neutral-400 sm:gap-2 sm:text-sm"
      title="Total visitors"
    >
      <FaRegEye aria-hidden="true" className="size-3.5 shrink-0 sm:size-4" />
      <span className="min-w-[3ch] text-right tabular-nums">{count?.toLocaleString() ?? "—"}</span>
      <span className="sr-only">visitors</span>
    </p>
  );
}
