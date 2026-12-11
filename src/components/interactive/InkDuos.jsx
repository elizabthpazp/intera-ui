"use client";
import React, { useId, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * @typedef {{id:string, label:string, ink:string, overprint:string}} InkPair
 * @param {{options:InkPair[], value?:string, onChange?:(id:string)=>void, label?:string}} props
 */
export default function InkDuos({ options, value, onChange, label = "Dúo de tintas" }) {
  const name = useId();
  const [selected, setSelected] = useState();
  const [copyResult, setCopyResult] = useState(null);
  const current = options.find(option => option.id === (value ?? selected)) ?? options[0];
  if (!current) return null;
  const css = `--intera-ink: ${current.ink};\n--intera-overprint: ${current.overprint};`;
  const status = copyResult?.css === css ? copyResult.status : null;
  async function copyColors() {
    try {
      await navigator.clipboard.writeText(css);
      setCopyResult({ css, status: "copied" });
    } catch {
      setCopyResult({ css, status: "manual" });
    }
  }
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(option => (
          <label key={option.id} className="flex cursor-pointer flex-col gap-2">
            <input className="peer sr-only" type="radio" name={name} checked={option.id === current.id}
              value={option.id} onChange={() => { setSelected(option.id); onChange?.(option.id); }} />
            <span aria-hidden="true" className="relative block h-10 w-[4.5rem] rounded-md border border-black/15 peer-checked:ring-2 peer-checked:ring-current peer-checked:ring-offset-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4"
              style={{ background: `linear-gradient(115deg, ${option.ink} 50%, ${option.overprint} 50%)` }}>
              {option.id === current.id && <Check size={16} className="absolute left-1.5 top-1.5 rounded-full bg-white p-0.5 text-black" />}
            </span>
            <span className="text-xs">{option.label}</span>
          </label>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs">{current.ink} / {current.overprint}</span>
        <button type="button" onClick={copyColors} className="inline-flex min-h-9 items-center gap-2 rounded-md border border-current px-3 text-xs font-semibold focus-visible:outline-offset-2">
          {status === "copied" ? <Check size={14} /> : <Copy size={14} />}
          <span aria-live="polite">{status === "copied" ? "CSS copiado" : "Copiar CSS"}</span>
        </button>
      </div>
      {status === "manual" && <label className="mt-2 block text-sm">Selecciona y copia las variables
        <textarea readOnly rows={2} value={css} onFocus={e => e.target.select()} className="mt-1 w-full rounded border p-2 font-mono text-xs text-black" />
      </label>}
    </fieldset>
  );
}
