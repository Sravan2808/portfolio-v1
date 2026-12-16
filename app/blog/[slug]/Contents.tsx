"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Dialog } from "radix-ui";
import styles from "./Contents.module.css";

function scrollToSection(target: HTMLElement) {
  const hash = `#${encodeURIComponent(target.id)}`;
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
}

export default function Contents({
  items,
}: {
  items: { id: string; title: string }[];
}) {
  const [active, setActive] = useState(items[0].id);
  const [progress, setProgress] = useState(0);
  const [showMobile, setShowMobile] = useState(false);
  const [open, setOpen] = useState(false);
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const title = items.find(({ id }) => id === active)?.title ?? items[0].title;

  useEffect(() => {
    const headings = items.map(({ id }) => document.getElementById(id)!);
    const article = headings[0];
    const desktop = window.matchMedia("(min-width: 80rem)");
    const readingLine = 90;

    function update() {
      let current = article;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > readingLine) break;
        current = heading;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      )
        current = headings[headings.length - 1];
      setActive(current.id);

      if (!desktop.matches) {
        const { top, height } = article.getBoundingClientRect();
        const distance = Math.max(1, height - window.innerHeight + readingLine + 72);
        const percent = Math.round(((readingLine - top) / distance) * 100);
        setShowMobile(top <= window.innerHeight / 2);
        setProgress(Math.min(100, Math.max(0, percent)));
      }
    }

    function onBreakpointChange() {
      if (desktop.matches) setOpen(false);
      update();
    }

    const observer = new ResizeObserver(update);
    observer.observe(article);
    update();
    desktop.addEventListener("change", onBreakpointChange);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", onBreakpointChange);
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

  function selectSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();

    if (open) {
      setPendingSection(id);
      setOpen(false);
      return;
    }

    scrollToSection(target);
  }

  const barContents = (
    <>
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-current" />
      <span className="min-w-0 flex-1 truncate">{title}</span>
      <span
        aria-hidden="true"
        className={styles.progress}
        style={{ "--progress": `${progress}%` } as CSSProperties}
      />
    </>
  );

  return (
    <>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger
          hidden={!showMobile}
          aria-label={`Open table of contents, current section: ${title}`}
          className={`${styles.bar} ${styles.trigger}`}
        >
          {barContents}
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className={`${styles.overlay} fixed inset-0 z-60 bg-black/15 xl:hidden`} />
          <Dialog.Content
            aria-describedby={undefined}
            className={styles.panel}
            onOpenAutoFocus={(event) => {
              const link = menu.current?.querySelector<HTMLAnchorElement>("[aria-current]");
              if (!link) return;
              event.preventDefault();
              link.focus();
            }}
            onCloseAutoFocus={(event) => {
              if (!pendingSection) return;
              const target = document.getElementById(pendingSection);
              setPendingSection(null);
              if (!target) return;
              event.preventDefault();
              scrollToSection(target);
            }}
          >
            <Dialog.Title className={styles.title}>Table of contents</Dialog.Title>
            <ul ref={menu} className={styles.menu}>
              {items.map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    data-selected={pendingSection === id ? "" : undefined}
                    className={styles.link}
                    onClick={(event) => selectSection(event, id)}
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
            <Dialog.Close aria-label="Close table of contents" className={`${styles.bar} ${styles.close}`}>
              {barContents}
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <nav
        aria-label="Table of contents"
        className="sticky top-8 z-20 hidden h-0 bg-(--page) text-sm xl:block"
      >
        <div
          ref={list}
          className="relative left-[calc(100%+3rem)] max-h-[80dvh] w-52 overflow-y-auto overscroll-contain"
        >
          <p className="mb-3 font-bold">Table of contents</p>
          {items.map(({ id, title }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`${styles.desktopLink} block border-l border-stone-700 py-1.5 pl-3 text-stone-400 hover:text-white aria-[current]:border-[#d1ccc2] aria-[current]:text-white daylight:border-(--edge) daylight:text-(--light-gray) daylight:hover:text-(--ink) daylight:aria-[current]:border-(--handle) daylight:aria-[current]:text-(--handle)`}
              onClick={(event) => selectSection(event, id)}
            >
              {title}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
