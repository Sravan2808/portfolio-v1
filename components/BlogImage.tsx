"use client";

import Image, { type ImageProps } from "next/image";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function BlogImage({ mobileSrc, alt, ...props }: ImageProps & { mobileSrc?: string }) {
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const ZoomIcon = zoomed ? ZoomOut : ZoomIn;

  function toggleZoom(x = 0.5, y = 0.5) {
    setZoomed(!zoomed);
    requestAnimationFrame(() => {
      const area = viewport.current;
      if (!area) return;
      area.scrollLeft = zoomed ? 0 : x * area.scrollWidth - area.clientWidth / 2;
      area.scrollTop = zoomed ? 0 : y * area.scrollHeight - area.clientHeight / 2;
    });
  }

  const image = <Image {...props} alt={alt} />;

  return (
    <Dialog onOpenChange={() => setZoomed(false)}>
      <DialogTrigger asChild>
        <button type="button" aria-label={`Enlarge ${alt}`} className="block w-full cursor-zoom-in rounded-lg">
          {mobileSrc ? (
            <picture>
              <source media="(max-width: 540px)" srcSet={mobileSrc} />
              {image}
            </picture>
          ) : image}
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={false}
        className="flex h-dvh w-screen max-w-none flex-col gap-0 rounded-none bg-neutral-950/95 p-0 text-white sm:max-w-none lg:h-auto lg:w-[calc(92vw+8px)] lg:rounded-xl lg:bg-neutral-950 lg:p-1"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 px-4 pt-[max(12px,env(safe-area-inset-top))] pb-2 lg:p-0 lg:pb-1">
          <DialogTitle className="line-clamp-2 text-sm font-medium text-neutral-200 lg:sr-only">
            {alt}
          </DialogTitle>
          <DialogClose
            aria-label="Close image"
            className="ml-auto grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20 lg:bg-transparent"
          >
            <X size={20} />
          </DialogClose>
        </div>
        <div ref={viewport} className="min-h-0 w-full flex-1 overflow-auto overscroll-contain lg:max-h-[80dvh] lg:flex-none">
          <button
            type="button"
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              if (!event.detail) return toggleZoom();
              toggleZoom((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
            }}
            className={zoomed ? "flex min-h-full w-[200%] cursor-zoom-out items-center" : "block size-full cursor-zoom-in"}
          >
            <picture className="block size-full">
              {mobileSrc && <source media="(max-width: 540px)" srcSet={mobileSrc} />}
              <Image
                src={props.src}
                alt={alt}
                width={props.width}
                height={props.height}
                unoptimized
                className={zoomed ? "h-auto w-full" : "size-full object-contain lg:h-auto lg:max-h-[80dvh]"}
              />
            </picture>
          </button>
        </div>
        <div className="flex shrink-0 justify-center pt-2 pb-[max(20px,env(safe-area-inset-bottom))] lg:hidden">
          <button
            type="button"
            onClick={() => toggleZoom()}
            className="flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 text-sm font-medium active:bg-white/20"
          >
            <ZoomIcon size={17} />
            {zoomed ? "Fit to screen" : "Zoom in"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
