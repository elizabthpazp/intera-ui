"use client";
import React, { useState } from "react";
import { Armchair } from "lucide-react";

/** @param {{headingAs?: "h2"|"h3"|"h4", rows?:string[], seatsPerRow?:number, occupied?:string[], onConfirm?:(seats:string[])=>void}} props */
export default function SeatAtlas({
  headingAs: Heading = "h2",
  rows = ["A", "B", "C", "D"],
  seatsPerRow = 6,
  occupied = ["A2", "B4", "D1"],
  onConfirm,
}) {
  const [selection, setSelection] = useState([]);
  const [confirmed, setConfirmed] = useState(false);
  const columns = Array.from({ length: seatsPerRow }, (_, i) => i + 1);
  const active = selection.filter(
    (id) =>
      !occupied.includes(id) &&
      rows.some((row) => columns.some((n) => row + n === id)),
  );
  function toggle(id) {
    setSelection(
      active.includes(id) ? active.filter((s) => s !== id) : [...active, id],
    );
    setConfirmed(false);
  }
  return (
    <section
      aria-label="SeatAtlas"
      className="rounded-3xl bg-[#30223d] p-5 text-[#fff4df] sm:p-8"
    >
      <Heading className="text-3xl font-serif">Elige tus butacas</Heading>
      <div className="mx-auto my-5 max-w-sm rounded-t-[50%] border-t-4 border-amber-200 py-2 text-center text-xs">
        Escenario
      </div>
      <div className="overflow-x-auto pb-2">
        {rows.map((row) => (
          <div key={row} className="mx-auto mb-2 flex w-max items-center gap-1">
            <span className="w-4 text-xs">{row}</span>
            {columns.map((n) => {
              const id = row + n,
                taken = occupied.includes(id);
              return (
                <button
                  type="button"
                  key={id}
                  disabled={taken}
                  aria-label={id}
                  aria-pressed={active.includes(id)}
                  onClick={() => toggle(id)}
                  className={`grid h-9 w-8 place-items-center rounded-t-lg rounded-b-sm border motion-safe:transition-colors disabled:opacity-35 sm:w-10 ${active.includes(id) ? "bg-amber-200 text-black" : "border-white/40"}`}
                >
                  {taken ? "×" : <Armchair aria-hidden="true" size={17} />}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs">× Ocupada</p>
      <p aria-live="polite" className="my-3 font-semibold">
        {confirmed ? "Selección confirmada" : "Tu selección"} ·{" "}
        {active.join(", ") || "Sin butacas"}
      </p>
      <button
        type="button"
        className="rounded-lg bg-amber-200 px-4 py-2 font-semibold text-black disabled:opacity-40"
        disabled={!active.length || confirmed}
        onClick={() => {
          setConfirmed(true);
          onConfirm?.(active);
        }}
      >
        Confirmar selección
      </button>
    </section>
  );
}
