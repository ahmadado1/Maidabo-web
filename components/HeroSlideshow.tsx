"use client";

// Home page hero: full-width photos that slide to the left on their own (like movie sites),
// every few seconds. Visitors can swipe, use the arrows or tap the dots; it pauses while
// the mouse is over it, and stays still for people who turned on "reduce motion".
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Slide = { src: string; alt: string };

const INTERVAL_MS = 4000; // time each photo stays before sliding to the next
// How many photos show side by side: 1 on phones, PER_VIEW_WIDE from 640px wide.
// (The photos are tall, so 2 or 3 side by side crop much less than one stretched across the screen.)
const PER_VIEW_WIDE = 2;

export default function HeroSlideshow({ slides }: { slides: readonly Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [perView, setPerView] = useState(1);
  const startX = useRef<number | null>(null);
  const count = slides.length;
  // Positions: the row can move until the last photo reaches the right edge, then starts again.
  const positions = Math.max(1, count - perView + 1);

  const go = useCallback((next: number) => setIndex(((next % positions) + positions) % positions), [positions]);

  // 1 photo on phones, PER_VIEW_WIDE side by side on wider screens.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 640px)");
    const update = () => setPerView(media.matches ? Math.min(PER_VIEW_WIDE, count) : 1);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [count]);
  // Screen size changed: keep the position valid.
  useEffect(() => {
    setIndex((i) => Math.min(i, positions - 1));
  }, [positions]);

  // Respect the system "reduce motion" setting.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Next photo every few seconds (restarts after each manual move).
  useEffect(() => {
    if (paused || reduceMotion || positions < 2) return;
    const timer = setTimeout(() => go(index + 1), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, paused, reduceMotion, positions, go]);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1)); // swipe left = next photo
      }}
      aria-roledescription="carousel"
      aria-label="Photos from Maidabo Foundation's work"
    >
      {/* The photos side by side; the row slides left to show the next one. */}
      <div
        className="flex h-full w-full"
        style={{
          transform: `translateX(-${(index * 100) / perView}%)`,
          transition: reduceMotion ? "none" : "transform 900ms cubic-bezier(0.65, 0, 0.35, 1)",
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className="relative h-full shrink-0 border-r border-navy-deep/40 last:border-r-0"
            style={{ width: `${100 / perView}%` }}
            aria-hidden={i < index || i >= index + perView}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              draggable={false}
              className="select-none object-cover object-[center_25%]"
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      {/* Arrows (larger screens) and dots, above the dark overlay */}
      {positions > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white backdrop-blur transition hover:bg-white/30 sm:flex"
            aria-label="Previous photo"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white backdrop-blur transition hover:bg-white/30 sm:flex"
            aria-label="Next photo"
          >
            ›
          </button>
          <div className="absolute bottom-5 right-5 z-20 flex gap-2 sm:bottom-8 sm:right-8">
            {Array.from({ length: positions }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-7 bg-sun" : "w-2.5 bg-white/55 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
