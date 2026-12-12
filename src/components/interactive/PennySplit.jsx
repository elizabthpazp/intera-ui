"use client";
import { appearance } from "../../lib/appearance";
import React, { useState } from "react";

/** @param {import("../../lib/appearance").Appearance<"heading"|"amountLabel"|"amount"|"people"|"peopleLabel"|"controls"|"decrease"|"count"|"increase"|"tips"|"tipLabel"|"choices"|"tip"|"summary"|"total"|"share"|"selectedTip"> & {labels?: Partial<Record<"heading"|"amount"|"people"|"decrease"|"increase"|"tip"|"total"|"error",string>>, locale?:string, headingAs?: "h2"|"h3"|"h4", initialAmount?:number, currency?:string}} props */
export default function PennySplit({
  headingAs: Heading = "h2",
  initialAmount = 43.5,
  currency = "EUR",
  labels = {},
  locale = "es-ES",
  theme = {},
  ...appearanceProps
}) {
  const part = appearance({ theme, ...appearanceProps });
  const [amount, setAmount] = useState(String(initialAmount));
  const [people, setPeople] = useState(3);
  const [tip, setTip] = useState(0);
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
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
      {...part(
        "root",
        "mx-auto max-w-lg rounded-t-2xl border-b-4 border-dashed border-[#abbaa9] bg-[#edf3e8] p-6 text-[#21382e]",
      )}
    >
      <Heading
        {...part("heading", "mb-5 font-mono text-3xl font-bold tracking-tight")}
      >
        {labels.heading ?? "Dividir la cuenta"}
      </Heading>
      <label {...part("amountLabel", "block font-semibold")}>
        {labels.amount ?? "Importe"} ({currency})
        <input
          type="number"
          min="0"
          step={1 / unit}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          {...part(
            "amount",
            "mt-2 w-full rounded-lg border border-[#a3b6a7] bg-white p-3 text-2xl tabular-nums",
          )}
        />
      </label>
      <div {...part("people", "my-4 flex items-center justify-between")}>
        <span {...part("peopleLabel")}>{labels.people ?? "Personas"}</span>
        <div {...part("controls", "flex items-center gap-3")}>
          <button
            type="button"
            aria-label={labels.decrease ?? "Quitar persona"}
            disabled={people === 1}
            onClick={() => setPeople(people - 1)}
            {...part(
              "decrease",
              "h-10 w-10 rounded-full border border-current disabled:opacity-30",
            )}
          >
            −
          </button>
          <b {...part("count")}>{people}</b>
          <button
            type="button"
            aria-label={labels.increase ?? "Añadir persona"}
            disabled={people === 50}
            onClick={() => setPeople(people + 1)}
            {...part(
              "increase",
              "h-10 w-10 rounded-full border border-current disabled:opacity-30",
            )}
          >
            +
          </button>
        </div>
      </div>
      <fieldset {...part("tips")}>
        <legend {...part("tipLabel", "mb-1")}>{labels.tip ?? "Propina"}</legend>
        <div {...part("choices", "flex flex-wrap gap-2")}>
          {[0, 10, 15, 20].map((p) => (
            <button
              type="button"
              key={p}
              aria-pressed={tip === p}
              onClick={() => setTip(p)}
              {...part(
                "tip",
                `rounded px-3 py-2 font-mono ${tip === p ? "bg-[#21382e] text-white" : "bg-white"}`,
                tip === p ? { backgroundColor: theme.primary } : undefined,
                tip === p ? "selectedTip" : undefined,
              )}
            >
              {p}%
            </button>
          ))}
        </div>
      </fieldset>
      <div
        aria-live="polite"
        {...part(
          "summary",
          "mt-5 border-t border-dashed border-current pt-4 font-mono",
        )}
      >
        {valid ? (
          <>
            <p {...part("total", "font-bold")}>
              {labels.total ?? "Total"} · {money.format(total / unit)}
            </p>
            <p {...part("share")}>
              {people - extra} × {money.format(each / unit)}
            </p>
            {extra > 0 && (
              <p {...part("share")}>
                {extra} × {money.format((each + 1) / unit)}
              </p>
            )}
          </>
        ) : (
          (labels.error ?? "Introduce un importe válido.")
        )}
      </div>
    </section>
  );
}
