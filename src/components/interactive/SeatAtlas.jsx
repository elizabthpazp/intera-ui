"use client";
import { appearance } from "../../lib/appearance";
import React, { useState } from "react";
import { Armchair } from "lucide-react";

/** @param {import("../../lib/appearance").Appearance<"heading"|"stage"|"map"|"row"|"rowLabel"|"seat"|"legend"|"summary"|"confirmButton"|"occupiedSeat"|"selectedSeat"|"availableSeat"|"confirmed"> & {labels?: Partial<Record<"heading"|"stage"|"occupied"|"confirmed"|"selection"|"empty"|"confirm",string>>, icons?: Partial<Record<"Armchair",React.ElementType>>, headingAs?: "h2"|"h3"|"h4", rows?:string[], seatsPerRow?:number, occupied?:string[], onConfirm?:(seats:string[])=>void}} props */
export default function SeatAtlas({
  headingAs: Heading = "h2",
  rows = ["A", "B", "C", "D"],
  seatsPerRow = 6,
  occupied = ["A2", "B4", "D1"],
  onConfirm,
  labels = {},
  icons = {},
  theme = {},
  ...appearanceProps
}) {
  const ArmchairIcon = icons.Armchair ?? Armchair;
  const part = appearance({ theme, ...appearanceProps });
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
      {...part("root", "rounded-3xl bg-[#30223d] p-5 text-[#fff4df] sm:p-8")}
    >
      <Heading {...part("heading", "text-3xl font-serif")}>
        {labels.heading ?? "Elige tus butacas"}
      </Heading>
      <div
        {...part(
          "stage",
          "mx-auto my-5 max-w-sm rounded-t-[50%] border-t-4 border-amber-200 py-2 text-center text-xs",
          { borderColor: theme.primary },
        )}
      >
        {labels.stage ?? "Escenario"}
      </div>
      <div {...part("map", "overflow-x-auto pb-2")}>
        {rows.map((row) => (
          <div
            key={row}
            {...part("row", "mx-auto mb-2 flex w-max items-center gap-1")}
          >
            <span {...part("rowLabel", "w-4 text-xs")}>{row}</span>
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
                  {...part(
                    "seat",
                    `grid h-9 w-8 place-items-center rounded-t-lg rounded-b-sm border motion-safe:transition-colors disabled:opacity-35 sm:w-10 ${active.includes(id) ? "bg-amber-200 text-black" : "border-white/40"}`,
                    active.includes(id)
                      ? { backgroundColor: theme.primary }
                      : undefined,
                    taken
                      ? "occupiedSeat"
                      : active.includes(id)
                        ? "selectedSeat"
                        : "availableSeat",
                  )}
                >
                  {taken ? "×" : <ArmchairIcon aria-hidden="true" size={17} />}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p {...part("legend", "mt-3 text-xs")}>
        {labels.occupied ?? "× Ocupada"}
      </p>
      <p aria-live="polite" {...part("summary", "my-3 font-semibold")}>
        {confirmed
          ? (labels.confirmed ?? "Selección confirmada")
          : (labels.selection ?? "Tu selección")}{" "}
        · {active.join(", ") || (labels.empty ?? "Sin butacas")}
      </p>
      <button
        type="button"
        {...part(
          "confirmButton",
          "rounded-lg bg-amber-200 px-4 py-2 font-semibold text-black disabled:opacity-40",
          { backgroundColor: theme.primary },
          confirmed ? "confirmed" : undefined,
        )}
        disabled={!active.length || confirmed}
        onClick={() => {
          setConfirmed(true);
          onConfirm?.(active);
        }}
      >
        {labels.confirm ?? "Confirmar selección"}
      </button>
    </section>
  );
}
