"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

interface SpaceCarouselProps {
  images: string[];
  alt: string;
  /** Pause auto-advance in milliseconds; 0 disables auto-advance. Default 5500ms. */
  intervalMs?: number;
}

export function SpaceCarousel({
  images,
  alt,
  intervalMs = 5500,
}: SpaceCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  useEffect(() => {
    if (total <= 1 || intervalMs <= 0) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [total, intervalMs]);

  if (total === 0) return null;

  const goPrev = () => setIndex((i) => (i - 1 + total) % total);
  const goNext = () => setIndex((i) => (i + 1) % total);

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden border border-gold/15 group/carousel">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={images[index]}
            alt={`${alt} — view ${index + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/45 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Corner glints */}
      <div className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/45 z-10" />
      <div className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/45 z-10" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/45 z-10" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/45 z-10" />

      {total > 1 && (
        <>
          {/* Prev / Next controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center border border-gold/30 bg-noir/45 text-gold/80 backdrop-blur-sm opacity-0 group-hover/carousel:opacity-100 hover:border-gold hover:text-gold hover:bg-noir/65 transition-all duration-500"
          >
            <span aria-hidden className="text-lg leading-none">‹</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center border border-gold/30 bg-noir/45 text-gold/80 backdrop-blur-sm opacity-0 group-hover/carousel:opacity-100 hover:border-gold hover:text-gold hover:bg-noir/65 transition-all duration-500"
          >
            <span aria-hidden className="text-lg leading-none">›</span>
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === index}
                className={`h-1 transition-all duration-500 ${
                  i === index
                    ? "w-7 bg-gold"
                    : "w-3 bg-cream/35 hover:bg-cream/65"
                }`}
              />
            ))}
          </div>

          {/* Counter */}
          <div className="pointer-events-none absolute top-3 right-3 z-20 text-[0.55rem] tracking-[0.4em] uppercase text-gold/65 font-sans">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>
        </>
      )}
    </div>
  );
}
