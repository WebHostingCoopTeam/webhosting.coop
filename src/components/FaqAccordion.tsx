"use client";

import { useId, useState, type ReactNode } from "react";
import Icon from "./Icon";

export function FaqAccordion({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <div id={id} className="mx-auto max-w-4xl text-left">
      {children}
    </div>
  );
}

export function FaqItem({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div className="mb-3 overflow-hidden rounded-whc border border-line bg-[var(--site-card-bg)]">
      <h4 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className={
            open
              ? "flex w-full cursor-pointer items-center justify-between gap-4 bg-primary px-5 py-4 text-left font-bold text-white"
              : "flex w-full cursor-pointer items-center justify-between gap-4 bg-surface px-5 py-4 text-left font-bold text-ink hover:bg-primary-100 dark:hover:bg-primary-800"
          }
        >
          <span>{title}</span>
          <Icon name={open ? "minus" : "plus"} />
        </button>
      </h4>
      <div id={panelId} role="region" hidden={!open} className="px-5 py-4">
        {children}
      </div>
    </div>
  );
}
