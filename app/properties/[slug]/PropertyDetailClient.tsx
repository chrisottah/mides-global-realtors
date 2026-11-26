"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { urlFor } from "@/lib/sanity/client";
import type { SanityImage } from "@/lib/sanity";

export default function PropertyDetailClient({
  rawImages,
  title,
}: {
  rawImages: SanityImage[];
  title: string;
}) {
  const images = useMemo(
    () => (rawImages ?? []).filter((img) => img?.asset).map((img) => urlFor(img)),
    [rawImages]
  );

  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const count = images.length;
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  // Lightbox: keyboard navigation + lock page scroll
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, next, prev]);

  if (count === 0) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center bg-sand text-sm text-muted">
        Photos coming soon
      </div>
    );
  }

  const onTouchEnd = (endX: number) => {
    if (touchStart === null || count < 2) return;
    const delta = endX - touchStart;
    if (Math.abs(delta) > 50) (delta < 0 ? next : prev)();
    setTouchStart(null);
  };

  return (
    <>
      {/* Main photo */}
      <div
        className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden bg-sand"
        onClick={() => setLightbox(true)}
        onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
        onTouchEnd={(e) => onTouchEnd(e.changedTouches[0].clientX)}
      >
        <Image
          src={images[index]}
          alt={`${title} - photo ${index + 1}`}
          fill
          priority={index === 0}
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 text-ink transition-colors hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 text-ink transition-colors hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-ink/80 px-3 py-1.5 text-xs font-semibold tracking-wide text-white">
          <Maximize2 className="h-3.5 w-3.5" />
          {index + 1} / {count}
        </div>
      </div>

      {/* Thumbnails */}
      {count > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`relative aspect-[4/3] w-24 shrink-0 overflow-hidden bg-sand transition-opacity sm:w-28 ${
                i === index ? "outline-2 outline-offset-2 outline-accent" : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="112px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setLightbox(false)}
            className="absolute right-5 top-5 z-10 p-2 text-white/80 transition-colors hover:text-white"
          >
            <X className="h-8 w-8" />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="relative h-[85vh] w-[92vw]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[index]}
              alt={`${title} - photo ${index + 1}`}
              fill
              sizes="92vw"
              className="object-contain"
            />
          </div>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm tracking-wide text-white/70">
            {index + 1} / {count}
          </p>
        </div>
      )}
    </>
  );
}
