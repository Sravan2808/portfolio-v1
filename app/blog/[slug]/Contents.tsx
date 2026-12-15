"use client";

import { useEffect, useRef, useState } from "react";
import { List } from "lucide-react";

export default function Contents({
  items,
}: {
  items: { id: string; title: string }[];
}) {
  const [active, setActive] = useState(items[0].id);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const headings = items.map(({ id }) => document.getElementById(id)!);
    function update() {
      let current = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > 90) break;
        current = heading;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      )
        current = headings[headings.length - 1];
      setActive(current.id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);
  useEffect(() => {
    const panel = list.current;
    const link = panel?.querySelector<HTMLElement>("[aria-current]");
    if (!panel || !link) return;
    const top = link.offsetTop;
    if (
      top < panel.scrollTop ||
      top + link.offsetHeight > panel.scrollTop + panel.clientHeight
    )
      panel.scrollTop = top - panel.clientHeight / 2;
  }, [active]);
  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-0 z-20 bg-(--page) py-3 text-sm xl:top-8 xl:h-0 xl:py-0"
    >
      <label className="flex items-center gap-3 border-b border-stone-800 daylight:border-(--edge) pb-3 xl:hidden">
        <List size={18} className="shrink-0" />
        <select
          aria-label="Table of contents"
          className="min-w-0 flex-1 truncate bg-(--page)"
          value={active}
          onChange={(event) => {
            window.location.hash = event.target.value;
          }}
        >
          {items.map(({ id, title }) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <div
        ref={list}
        className="relative left-[calc(100%+3rem)] hidden max-h-[80dvh] w-52 overflow-y-auto overscroll-contain xl:block"
      >
        <p className="mb-3 font-bold">Table of contents</p>
        {items.map(({ id, title }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className="block border-l border-stone-700 py-1.5 pl-3 text-stone-400 hover:text-white aria-[current]:border-[#d1ccc2] aria-[current]:text-white daylight:border-(--edge) daylight:text-(--light-gray) daylight:hover:text-(--ink) daylight:aria-[current]:border-(--handle) daylight:aria-[current]:text-(--handle)"
          >
            {title}
          </a>
        ))}
      </div>
    </nav>
  );
}
