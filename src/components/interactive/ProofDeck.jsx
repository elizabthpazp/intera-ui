"use client";
import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark } from "lucide-react";

/**
 * @typedef {{id:string, label:string, preview:React.ReactNode}} Proof
 * @param {{items:Proof[], value?:string, onChange?:(id:string)=>void, onShortlistChange?:(ids:string[])=>void, label?:string}} props
 */
export default function ProofDeck({ items, value, onChange, onShortlistChange, label = "Matriz" }) {
  const [selected, setSelected] = useState();
  const [shortlist, setShortlist] = useState([]);
  if (!items.length) return null;
  const index = Math.max(0, items.findIndex(item => item.id === (value ?? selected)));
  const current = items[index];
  const saved = items.filter(item => shortlist.includes(item.id));
  const isSaved = shortlist.includes(current.id);
  function choose(id) {
    setSelected(id);
    onChange?.(id);
  }
  function step(direction) {
    choose(items[(index + direction + items.length) % items.length].id);
  }
  function toggleSaved() {
    const ids = saved.map(item => item.id);
    const next = isSaved ? ids.filter(id => id !== current.id) : [...ids, current.id];
    setShortlist(next);
    onShortlistChange?.(next);
  }
  const arrowClass = "grid h-10 w-10 place-items-center rounded-full border border-current hover:bg-current/10 focus-visible:outline-offset-2 disabled:opacity-30";
  return (
    <section aria-label={label}>
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h3 className="font-semibold">{label}</h3>
        <span className="font-mono text-xs tabular-nums">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
      </div>
      <div className="relative isolate mx-auto px-4 py-2">
        <div aria-hidden="true" className="absolute inset-x-5 inset-y-2 -z-10 -rotate-3 rounded-md bg-[#bab7a3]" />
        <div aria-hidden="true" className="absolute inset-x-5 inset-y-2 -z-10 rotate-2 rounded-md bg-[#dedbc6]" />
        <div key={current.id} className="relative overflow-hidden rounded-md border border-black/15 bg-[#f6f2dd] shadow-sm motion-safe:animate-fadeIn">
          {current.preview}
        </div>
        <button type="button" aria-label={`Marcar ${current.label} como favorita`} aria-pressed={isSaved} title="Marcar como favorita" onClick={toggleSaved}
          className="absolute right-5 top-3 grid h-9 w-9 place-items-center rounded-full text-[#413d37] hover:bg-black/10 focus-visible:outline-offset-2">
          <Bookmark size={17} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>
      {saved.length > 0 && <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span>Favoritas</span>
        {saved.map(item => <button type="button" key={item.id} onClick={() => choose(item.id)}
          className="rounded-full border border-current px-2.5 py-1.5 focus-visible:outline-offset-2">{item.label}</button>)}
      </div>}
      <div className="mt-3 flex items-center justify-between gap-3">
        <button type="button" aria-label="Matriz anterior" className={arrowClass} disabled={items.length < 2} onClick={() => step(-1)}><ArrowLeft size={17} /></button>
        <span aria-live="polite" aria-atomic="true" className="text-sm font-semibold">{current.label}</span>
        <button type="button" aria-label="Matriz siguiente" className={arrowClass} disabled={items.length < 2} onClick={() => step(1)}><ArrowRight size={17} /></button>
      </div>
    </section>
  );
}
