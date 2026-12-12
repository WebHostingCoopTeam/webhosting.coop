"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Icon from "./Icon";

/**
 * Trigger + modal for the YouTube video. The iframe only mounts while the
 * modal is open, so playback autoplays on open and stops on close (the old
 * behaviour, without the dead "Modal title" / "Save changes").
 */
export function VideoButton({
  videoId,
  className,
  style,
  showFooter = false,
  children,
}: {
  videoId: string;
  className?: string;
  style?: React.CSSProperties;
  showFooter?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Move focus into the dialog on open, back to the trigger on close.
  useEffect(() => {
    if (open) closeRef.current?.focus();
    else if (dialogRef.current?.dataset.wasOpen)
      triggerRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (dialogRef.current) dialogRef.current.dataset.wasOpen = "1";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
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
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={className}
        style={style}
        aria-label="Play the WebHosting.coop video"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      {
        <div
          ref={dialogRef}
          hidden={!open}
          role="dialog"
          aria-modal="true"
          aria-label="WebHosting.coop video"
          className={
            open
              ? "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
              : "hidden"
          }
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-whc-lg bg-[var(--site-card-bg)] p-4 shadow-whc"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between">
              <h2 className="m-0 text-lg font-bold text-ink">
                WebHosting.coop - Non-Profit Web Hosting
              </h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded p-1 text-xl text-ink hover:bg-surface"
              >
                <Icon name="remove" />
              </button>
            </div>
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src={
                  open
                    ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&showinfo=0&modestbranding=1&rel=0`
                    : undefined
                }
                title="WebHosting.coop video"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            {showFooter ? (
              <div className="-mx-3 mt-4 flex flex-wrap items-center">
                <div className="w-full px-3 sm:w-1/6">
                  <p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      src="/images/template/servers.svg"
                      style={{ width: "80px" }}
                    />
                  </p>
                </div>
                <div className="w-full px-3 sm:w-1/2">
                  <p>
                    <strong>Become a Member Today!</strong>
                    <br />
                    Get your website started today with the most progressive
                    web hosting company on the internet!
                  </p>
                </div>
                <div className="w-full px-3 text-center sm:w-1/3">
                  <Link
                    href="/website-hosting/"
                    className="btn btn-contrast btn-large rounded"
                    style={{ margin: "20px" }}
                  >
                    <Icon name="search" /> View Hosting Plans
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-4 text-right">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      }
    </>
  );
}

export function YouTubeEmbed({ videoId }: { videoId: string }) {
  return (
    <div className="mx-auto mt-10 aspect-video w-full max-w-3xl">
      <iframe
        className="h-full w-full border border-body shadow-whc"
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title="WebHosting.coop video"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
