"use client";
import { appearance } from "../../lib/appearance";
import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark } from "lucide-react";

/**
 * @typedef {{id:string, label:string, preview:React.ReactNode}} Proof
 * @param {import("../../lib/appearance").Appearance<"header"|"heading"|"count"|"stack"|"backSheet"|"middleSheet"|"preview"|"favoriteButton"|"favorites"|"favoritesLabel"|"favorite"|"controls"|"previousButton"|"caption"|"nextButton"|"saved"> & {labels?: Partial<Record<"previous"|"next"|"favorites"|"bookmark",string>>, icons?: Partial<Record<"Bookmark"|"ArrowLeft"|"ArrowRight",React.ElementType>>, items:Proof[], value?:string, onChange?:(id:string)=>void, onShortlistChange?:(ids:string[])=>void, label?:string}} props
 */
export default function ProofDeck({
  items,
  value,
  onChange,
  onShortlistChange,
  label = "Matriz",
  labels = {},
  icons = {},
  theme = {},
  ...appearanceProps
}) {
  const BookmarkIcon = icons.Bookmark ?? Bookmark;
  const ArrowLeftIcon = icons.ArrowLeft ?? ArrowLeft;
  const ArrowRightIcon = icons.ArrowRight ?? ArrowRight;
  const part = appearance({ theme, ...appearanceProps });
  const [selected, setSelected] = useState();
  const [shortlist, setShortlist] = useState([]);
  if (!items.length) return null;
  const index = Math.max(
    0,
    items.findIndex((item) => item.id === (value ?? selected)),
  );
  const current = items[index];
  const saved = items.filter((item) => shortlist.includes(item.id));
  const isSaved = shortlist.includes(current.id);
  function choose(id) {
    setSelected(id);
    onChange?.(id);
  }
  function step(direction) {
    choose(items[(index + direction + items.length) % items.length].id);
  }
  function toggleSaved() {
    const ids = saved.map((item) => item.id);
    const next = isSaved
      ? ids.filter((id) => id !== current.id)
      : [...ids, current.id];
    setShortlist(next);
    onShortlistChange?.(next);
  }
  const arrowClass =
    "grid h-10 w-10 place-items-center rounded-full border border-current hover:bg-current/10 focus-visible:outline-offset-2 disabled:opacity-30";
  return (
    <section {...part("root")} aria-label={label}>
      <div
        {...part("header", "mb-4 flex items-baseline justify-between gap-2")}
      >
        <h3 {...part("heading", "font-semibold")}>{label}</h3>
        <span {...part("count", "font-mono text-xs tabular-nums")}>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
      </div>
      <div {...part("stack", "relative isolate mx-auto px-4 py-2")}>
        <div
          aria-hidden="true"
          {...part(
            "backSheet",
            "absolute inset-x-5 inset-y-2 -z-10 -rotate-3 rounded-md bg-[#bab7a3]",
          )}
        />
        <div
          aria-hidden="true"
          {...part(
            "middleSheet",
            "absolute inset-x-5 inset-y-2 -z-10 rotate-2 rounded-md bg-[#dedbc6]",
          )}
        />
        <div
          key={current.id}
          {...part(
            "preview",
            "relative overflow-hidden rounded-md border border-black/15 bg-[#f6f2dd] shadow-sm motion-safe:animate-fadeIn",
          )}
        >
          {current.preview}
        </div>
        <button
          type="button"
          aria-label={
            labels.bookmark
              ? `${labels.bookmark} · ${current.label}`
              : `Marcar ${current.label} como favorita`
          }
          aria-pressed={isSaved}
          title={labels.bookmark ?? "Marcar como favorita"}
          onClick={toggleSaved}
          {...part(
            "favoriteButton",
            "absolute right-5 top-3 grid h-9 w-9 place-items-center rounded-full text-[#413d37] hover:bg-black/10 focus-visible:outline-offset-2",
            { color: theme.primary },
            isSaved ? "saved" : undefined,
          )}
        >
          <BookmarkIcon size={17} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>
      {saved.length > 0 && (
        <div
          {...part(
            "favorites",
            "mt-3 flex flex-wrap items-center gap-2 text-xs",
          )}
        >
          <span {...part("favoritesLabel")}>
            {labels.favorites ?? "Favoritas"}
          </span>
          {saved.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => choose(item.id)}
              {...part(
                "favorite",
                "rounded-full border border-current px-2.5 py-1.5 focus-visible:outline-offset-2",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
      <div
        {...part("controls", "mt-3 flex items-center justify-between gap-3")}
      >
        <button
          type="button"
          aria-label={labels.previous ?? "Matriz anterior"}
          {...part("previousButton", arrowClass)}
          disabled={items.length < 2}
          onClick={() => step(-1)}
        >
          <ArrowLeftIcon size={17} />
        </button>
        <span
          aria-live="polite"
          aria-atomic="true"
          {...part("caption", "text-sm font-semibold")}
        >
          {current.label}
        </span>
        <button
          type="button"
          aria-label={labels.next ?? "Matriz siguiente"}
          {...part("nextButton", arrowClass)}
          disabled={items.length < 2}
          onClick={() => step(1)}
        >
          <ArrowRightIcon size={17} />
        </button>
      </div>
    </section>
  );
}
