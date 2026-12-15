"use client";

import ThemeToggle from "./ThemeToggle";
import { useState } from "react";
import { FaChevronLeft } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import BlurFadeIn from "@/components/BlurFadeIn";
const limit = 5;
export default function FilteredListing<T>({
  title,
  description,
  items,
  children,
}: {
  title: string;
  description: string;
  items: { item: T; tags: Set<string> }[];
  children: (results: T[]) => React.ReactNode;
}) {
  const counts = new Map<string, number>();
  for (const { tags } of items) {
    for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  const topics = [...counts].sort((a, b) => b[1] - a[1]);

  const router = useRouter();
  const [selected, setSelected] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? topics : topics.slice(0, limit);
  const results = items
    .filter(({ tags }) => selected === "All" || tags.has(selected))
    .map(({ item }) => item);

  return (
    <BlurFadeIn
      className="portfolio page-frame"
      inView={false}
    >
      <header className="grid-row">
        <div className="flex items-center justify-between">
          <h1 className="mr-auto text-2xl sm:text-3xl font-bold text-gray-100 daylight:text-(--ink)">
            {title}
          </h1>
          <Button
            aria-label="Back to home"
            onClick={() => router.push("/")}
            variant="ghost"
            className="cursor-pointer gap-2 text-stone-400 daylight:text-(--light-gray)"
          >
            <FaChevronLeft /> Home
          </Button>
          <ThemeToggle />
        </div>
        <p className="mt-1 text-base sm:text-lg text-(--light-gray)">
          {description}
        </p>
      </header>

      <div
        role="group"
        aria-label="Filter by topic"
        className="grid-row topic-filters grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3"
      >
        {[["All", items.length] as const, ...visible].map(([name, count]) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === name}
            onClick={() => setSelected(name)}
            className="flex cursor-pointer items-center justify-between gap-1 sm:gap-3 rounded-full bg-neutral-800 px-2.5 sm:px-3 py-2 sm:py-1.5 text-sm sm:text-base text-neutral-400 transition-colors hover:text-white aria-pressed:bg-neutral-300 aria-pressed:text-neutral-900"
          >
            {name}
            <span className="min-w-6 rounded-full bg-black/50 px-1.5 text-xs in-aria-pressed:bg-black/15">
              {count}
            </span>
          </button>
        ))}
        {topics.length > limit && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => {
              if (
                expanded &&
                topics.slice(limit).some(([name]) => name === selected)
              )
                setSelected("All");
              setExpanded(!expanded);
            }}
            className="col-span-2 justify-self-center cursor-pointer rounded-full bg-neutral-800 px-3 py-2 sm:py-1.5 text-sm sm:text-base text-neutral-400 hover:text-white"
          >
            {expanded ? "Show less" : `${topics.length - limit} Show all`}
          </button>
        )}
      </div>
      <div className="grid-row">{children(results)}</div>
    </BlurFadeIn>
  );
}
