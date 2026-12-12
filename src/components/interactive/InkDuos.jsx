"use client";
import { appearance } from "../../lib/appearance";
import React, { useId, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * @typedef {{id:string, label:string, ink:string, overprint:string}} InkPair
 * @param {import("../../lib/appearance").Appearance<"heading"|"options"|"option"|"input"|"swatch"|"name"|"footer"|"colors"|"copyButton"|"copyLabel"|"manual"|"code"|"selectedSwatch"> & {labels?: Partial<Record<"copy"|"copied"|"manual",string>>, icons?: Partial<Record<"Check"|"Copy",React.ElementType>>, options:InkPair[], value?:string, onChange?:(id:string)=>void, label?:string}} props
 */
export default function InkDuos({
  options,
  value,
  onChange,
  label = "Dúo de tintas",
  labels = {},
  icons = {},
  theme = {},
  ...appearanceProps
}) {
  const CheckIcon = icons.Check ?? Check;
  const CopyIcon = icons.Copy ?? Copy;
  const part = appearance({ theme, ...appearanceProps });
  const name = useId();
  const [selected, setSelected] = useState();
  const [copyResult, setCopyResult] = useState(null);
  const current =
    options.find((option) => option.id === (value ?? selected)) ?? options[0];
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
    <fieldset {...part("root", "min-w-0")}>
      <legend {...part("heading", "mb-3 font-semibold")}>{label}</legend>
      <div {...part("options", "flex flex-wrap gap-2")}>
        {options.map((option) => (
          <label
            key={option.id}
            {...part("option", "flex cursor-pointer flex-col gap-2")}
          >
            <input
              {...part("input", "peer sr-only")}
              type="radio"
              name={name}
              checked={option.id === current.id}
              value={option.id}
              onChange={() => {
                setSelected(option.id);
                onChange?.(option.id);
              }}
            />
            <span
              aria-hidden="true"
              {...part(
                "swatch",
                "relative block h-10 w-[4.5rem] rounded-md border border-black/15 peer-checked:ring-2 peer-checked:ring-current peer-checked:ring-offset-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4",
                {
                  background: `linear-gradient(115deg, ${option.ink} 50%, ${option.overprint} 50%)`,
                  color: theme.primary,
                },
                current.id === option.id ? "selectedSwatch" : undefined,
              )}
            >
              {option.id === current.id && (
                <CheckIcon
                  size={16}
                  className="absolute left-1.5 top-1.5 rounded-full bg-white p-0.5 text-black"
                />
              )}
            </span>
            <span {...part("name", "text-xs")}>{option.label}</span>
          </label>
        ))}
      </div>
      <div
        {...part(
          "footer",
          "mt-4 flex flex-wrap items-center justify-between gap-2",
        )}
      >
        <span {...part("colors", "font-mono text-xs")}>
          {current.ink} / {current.overprint}
        </span>
        <button
          type="button"
          onClick={copyColors}
          {...part(
            "copyButton",
            "inline-flex min-h-9 items-center gap-2 rounded-md border border-current px-3 text-xs font-semibold focus-visible:outline-offset-2",
            { color: theme.primary },
          )}
        >
          {status === "copied" ? (
            <CheckIcon size={14} />
          ) : (
            <CopyIcon size={14} />
          )}
          <span {...part("copyLabel")} aria-live="polite">
            {status === "copied"
              ? (labels.copied ?? "CSS copiado")
              : (labels.copy ?? "Copiar CSS")}
          </span>
        </button>
      </div>
      {status === "manual" && (
        <label {...part("manual", "mt-2 block text-sm")}>
          {labels.manual ?? "Selecciona y copia las variables"}
          <textarea
            readOnly
            rows={2}
            value={css}
            onFocus={(e) => e.target.select()}
            {...part(
              "code",
              "mt-1 w-full rounded border p-2 font-mono text-xs text-black",
            )}
          />
        </label>
      )}
    </fieldset>
  );
}
