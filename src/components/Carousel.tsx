"use client";

import { Children, useEffect, useState, type ReactNode } from "react";
import Icon from "./Icon";

/** Auto-advancing carousel; legacy interval was 16s. */
export default function Carousel({
  children,
  intervalMs = 16000,
}: {
  children: ReactNode;
  intervalMs?: number;
}) {
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const t = setInterval(
      () => setActive((v) => (v + 1) % slides.length),
      intervalMs,
    );
    return () => clearInterval(t);
  }, [paused, slides.length, intervalMs]);

  const go = (dir: number) =>
    setActive((v) => (v + dir + slides.length) % slides.length);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <div key={i} hidden={active !== i} aria-hidden={active !== i}>
          {slide}
        </div>
      ))}
      <button
        type="button"
        aria-label="Previous"
        onClick={() => go(-1)}
        className="absolute top-1/2 left-0 -translate-y-1/2 cursor-pointer rounded-full bg-surface/90 p-2 text-2xl text-ink shadow-whc hover:bg-surface"
      >
        <Icon name="chevron-left" />
      </button>
      <button
        type="button"
        aria-label="Next"
        onClick={() => go(1)}
        className="absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer rounded-full bg-surface/90 p-2 text-2xl text-ink shadow-whc hover:bg-surface"
      >
        <Icon name="chevron-right" />
      </button>
      <ol className="m-0 mt-4 flex list-none justify-center gap-2 p-0">
        {slides.map((_, i) => (
          <li key={i}>
            <button
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={active === i}
              onClick={() => setActive(i)}
              className={
                active === i
                  ? "h-3 w-3 cursor-pointer rounded-full bg-primary"
                  : "h-3 w-3 cursor-pointer rounded-full bg-primary-200 hover:bg-primary-300"
              }
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
