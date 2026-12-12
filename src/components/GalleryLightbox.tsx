"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

export interface GalleryImage {
  full: string;
  thumb: string;
  alt: string;
}

export default function GalleryLightbox({
  images,
}: {
  images: GalleryImage[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Move focus into the dialog on open, back to the thumbnail on close.
  useEffect(() => {
    if (open !== null) closeRef.current?.focus();
    else triggerRef.current?.focus();
  }, [open === null]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          "button, [href], iframe, [tabindex]:not([tabindex='-1'])",
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      if (e.key === "ArrowRight")
        setOpen((v) => (v === null ? v : (v + 1) % images.length));
      if (e.key === "ArrowLeft")
        setOpen((v) =>
          v === null ? v : (v - 1 + images.length) % images.length,
        );
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <>
      <div className="-mx-3 flex flex-wrap">
        {images.map((image, i) => (
          <div key={image.full} className="w-full px-3 pb-6 sm:w-1/2 lg:w-1/4">
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setOpen(i);
              }}
              className="block w-full cursor-pointer overflow-hidden rounded-whc p-0 shadow-whc"
              aria-label={`Enlarge ${image.alt || "photo"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.thumb}
                alt={image.alt}
                className="block h-auto w-full"
                loading="lazy"
              />
            </button>
          </div>
        ))}
      </div>
      {open !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={images[open].alt || "Photo"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Previous"
            className="absolute left-4 cursor-pointer rounded-full bg-surface/90 p-2 text-2xl text-ink"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + images.length) % images.length);
            }}
          >
            <Icon name="chevron-left" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[open].full}
            alt={images[open].alt}
            className="max-h-[90vh] max-w-[90vw] rounded-whc"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label="Next"
            className="absolute right-4 cursor-pointer rounded-full bg-surface/90 p-2 text-2xl text-ink"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % images.length);
            }}
          >
            <Icon name="chevron-right" />
          </button>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            className="absolute top-4 right-4 cursor-pointer rounded-full bg-surface/90 p-2 text-2xl text-ink"
            onClick={() => setOpen(null)}
          >
            <Icon name="remove" />
          </button>
        </div>
      )}
    </>
  );
}
