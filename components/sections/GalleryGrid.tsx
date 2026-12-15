"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/cn";

const aspect: Record<GalleryItem["shape"], string> = {
  tall: "aspect-[4/5]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
};

export function GalleryGrid({ items, filters = false }: { items: GalleryItem[]; filters?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const visible = filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <>
      {filters && (
        <div className="-mx-5 mb-10 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  "h-10 rounded-full border px-5 font-display text-sm font-semibold whitespace-nowrap transition-colors",
                  filter === c ? "border-navy bg-navy text-white" : "border-line bg-white text-slate hover:border-brand hover:text-brand",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="columns-2 gap-3 sm:gap-5 lg:columns-3 xl:columns-4 [&>*]:mb-3 sm:[&>*]:mb-5">
        {visible.map((item, i) => (
          <m.figure
            key={item.src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
            className="group relative break-inside-avoid overflow-hidden rounded-2xl bg-mist"
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={cn("relative block w-full cursor-zoom-in", aspect[item.shape])}
              aria-label={`Open larger image: ${item.caption}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                quality={70}
                className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute top-4 right-4 grid size-9 scale-90 place-items-center rounded-full bg-white/90 text-navy opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <Expand className="size-4" aria-hidden />
              </span>
            </button>
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
              <span className="hidden text-[0.6875rem] font-medium text-white/60 sm:block">{item.category}</span>
              <span className="mt-0.5 block font-display text-[0.8125rem] leading-snug font-semibold sm:text-[0.9375rem]">{item.caption}</span>
            </figcaption>
          </m.figure>
        ))}
      </div>

      <Lightbox items={visible} index={open} onChange={setOpen} />
    </>
  );
}

function Lightbox({ items, index, onChange }: { items: GalleryItem[]; index: number | null; onChange: (i: number | null) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = items.length;
  const go = useCallback(
    (d: number) => index !== null && onChange((index + d + total) % total),
    [index, total, onChange],
  );

  useEffect(() => {
    if (index === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, go, onChange]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={item.caption}
          className="fixed inset-0 z-[70] flex flex-col bg-navy-950/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white sm:px-8">
            <p className="text-sm text-white/60">
              {index! + 1} / {total}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => onChange(null)}
              aria-label="Close image"
              className="grid size-11 place-items-center rounded-full border border-white/20 hover:bg-white hover:text-navy"
            >
              <X className="size-5" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait">
              <m.div
                key={item.src}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative aspect-[16/9] w-full max-w-6xl overflow-hidden rounded-2xl"
              >
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1280px) 1200px, 100vw" quality={80} className="object-contain" />
              </m.div>
            </AnimatePresence>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-3 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-navy sm:left-6"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-3 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-navy sm:right-6"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
          <div className="flex flex-col items-center gap-2 px-5 py-6 text-center text-white">
            <p className="font-display text-lg font-semibold">{item.caption}</p>
            <Link
              href={item.href}
              onClick={() => onChange(null)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white"
            >
              View product
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
