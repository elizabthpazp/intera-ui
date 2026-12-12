"use client";
import React, { useState } from "react";

/** @param {{headingAs?: "h2"|"h3"|"h4", initialAmount?:number, currency?:string}} props */
export default function PennySplit({
  headingAs: Heading = "h2",
  initialAmount = 43.5,
  currency = "EUR",
}) {
  const [amount, setAmount] = useState(String(initialAmount));
  const [people, setPeople] = useState(3);
  const [tip, setTip] = useState(0);
  const money = new Intl.NumberFormat("es-ES", { style: "currency", currency });
  const unit = 10 ** money.resolvedOptions().maximumFractionDigits;
  const base = Math.round(Number(amount) * unit);
  const total = base + Math.round((base * tip) / 100);
  const valid =
    amount.trim() !== "" && Number(amount) >= 0 && Number.isSafeInteger(total);
  const each = Math.floor(total / people),
    extra = total % people;
  return (
    <section
      aria-label="PennySplit"
      className="mx-auto max-w-lg rounded-t-2xl border-b-4 border-dashed border-[#abbaa9] bg-[#edf3e8] p-6 text-[#21382e]"
    >
      <Heading className="mb-5 font-mono text-3xl font-bold tracking-tight">
        Dividir la cuenta
      </Heading>
      <label className="block font-semibold">
        Importe ({currency})
        <input
          type="number"
          min="0"
          step={1 / unit}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[#a3b6a7] bg-white p-3 text-2xl tabular-nums"
        />
      </label>
      <div className="my-4 flex items-center justify-between">
        <span>Personas</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Quitar persona"
            disabled={people === 1}
            onClick={() => setPeople(people - 1)}
            className="h-10 w-10 rounded-full border border-current disabled:opacity-30"
          >
            −
          </button>
          <b>{people}</b>
          <button
            type="button"
            aria-label="Añadir persona"
            disabled={people === 50}
            onClick={() => setPeople(people + 1)}
            className="h-10 w-10 rounded-full border border-current disabled:opacity-30"
          >
            +
          </button>
        </div>
      </div>
      <fieldset>
        <legend className="mb-1">Propina</legend>
        <div className="flex flex-wrap gap-2">
          {[0, 10, 15, 20].map((p) => (
            <button
              type="button"
              key={p}
              aria-pressed={tip === p}
              onClick={() => setTip(p)}
              className={`rounded px-3 py-2 font-mono ${tip === p ? "bg-[#21382e] text-white" : "bg-white"}`}
            >
              {p}%
            </button>
          ))}
        </div>
      </fieldset>
      <div
        aria-live="polite"
        className="mt-5 border-t border-dashed border-current pt-4 font-mono"
      >
        {valid ? (
          <>
            <p className="font-bold">Total · {money.format(total / unit)}</p>
            <p>
              {people - extra} × {money.format(each / unit)}
            </p>
            {extra > 0 && (
              <p>
                {extra} × {money.format((each + 1) / unit)}
              </p>
            )}
          </>
        ) : (
          "Introduce un importe válido."
        )}
      </div>
    </section>
  );
}
