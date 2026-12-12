"use client";

import {
  Children,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export default function Tabs({
  labels,
  orientation = "horizontal",
  children,
}: {
  labels: string[];
  orientation?: "horizontal" | "vertical";
  children: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const panels = Children.toArray(children);
  const vertical = orientation === "vertical";
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // WAI-ARIA tabs pattern: roving tabindex, arrows move + activate.
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const last = labels.length - 1;
    let next: number | null = null;
    if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else if (e.key === (vertical ? "ArrowDown" : "ArrowRight"))
      next = i === last ? 0 : i + 1;
    else if (e.key === (vertical ? "ArrowUp" : "ArrowLeft"))
      next = i === 0 ? last : i - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={vertical ? "flex w-full flex-col gap-6 md:flex-row" : "w-full"}>
      <ul
        role="tablist"
        aria-orientation={orientation}
        className={
          vertical
            ? "m-0 flex list-none flex-row flex-wrap gap-2 p-0 md:w-56 md:shrink-0 md:flex-col"
            : "m-0 flex list-none flex-wrap justify-center gap-2 p-0"
        }
      >
        {labels.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              role="tab"
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${baseId}-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`${baseId}-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={
                active === i
                  ? "w-full cursor-pointer border-l-4 border-primary bg-surface px-4 py-3 text-left text-sm font-bold uppercase tracking-wider text-primary"
                  : "w-full cursor-pointer border-l-4 border-transparent px-4 py-3 text-left text-sm font-bold uppercase tracking-wider text-ink hover:bg-surface hover:text-primary"
              }
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
      <div className={vertical ? "min-w-0 flex-1" : "mt-6"}>
        {panels.map((panel, i) => (
          <div
            key={i}
            role="tabpanel"
            id={`${baseId}-panel-${i}`}
            aria-labelledby={`${baseId}-tab-${i}`}
            hidden={active !== i}
            // Panels contain legacy -mx-3 rows, which need a px-3
            // parent or they overflow the viewport by 8px.
            className="px-3"
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}
