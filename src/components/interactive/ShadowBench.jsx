"use client";
import { appearance } from "../../lib/appearance";
import React, { useState } from "react";

/** @param {import("../../lib/appearance").Appearance<"heading"|"stage"|"preview"|"controls"|"control"|"slider"|"value"|"codeLabel"|"code"> & {labels?: Partial<Record<"heading"|"preview"|"horizontal"|"vertical"|"blur"|"code",string>>, headingAs?: "h2"|"h3"|"h4", color?:string, onChange?:(shadow:string)=>void}} props */
export default function ShadowBench({
  headingAs: Heading = "h2",
  color = "#454077",
  onChange,
  labels = {},
  theme = {},
  ...appearanceProps
}) {
  const part = appearance({ theme, ...appearanceProps });
  const [values, setValues] = useState([12, 16, 24]);
  const shadow = (a) => `${a[0]}px ${a[1]}px ${a[2]}px ${color}`;
  return (
    <section
      aria-label="ShadowBench"
      {...part(
        "root",
        "overflow-hidden rounded-3xl bg-[#e5e1fa] text-[#29234d]",
      )}
    >
      <Heading
        {...part("heading", "px-6 pt-5 text-2xl font-bold tracking-tight")}
      >
        {labels.heading ?? "Editor de sombras"}
      </Heading>
      <div
        {...part("stage", "grid h-44 place-items-center overflow-hidden", {
          backgroundImage: "radial-gradient(#87819b 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        })}
      >
        <div
          role="img"
          aria-label={labels.preview ?? "Vista previa"}
          {...part(
            "preview",
            "h-20 w-28 rounded-2xl border border-white bg-[#faf9ff]",
            { boxShadow: shadow(values) },
          )}
        />
      </div>
      <div {...part("controls", "space-y-3 bg-[#f7f5ff] p-5")}>
        {[
          labels.horizontal ?? "Horizontal",
          labels.vertical ?? "Vertical",
          labels.blur ?? "Desenfoque",
        ].map((label, i) => (
          <label
            key={label}
            {...part(
              "control",
              "grid grid-cols-[6rem_1fr_3rem] items-center gap-2 text-sm",
            )}
          >
            {label}
            <input
              type="range"
              min={i === 2 ? 0 : -40}
              max={i === 2 ? 60 : 40}
              value={values[i]}
              {...part("slider", "w-full accent-violet-800", {
                accentColor: theme.primary,
              })}
              onChange={(e) => {
                const next = values.map((v, index) =>
                  index === i ? Number(e.target.value) : v,
                );
                setValues(next);
                onChange?.(shadow(next));
              }}
            />
            <span {...part("value", "text-right")}>{values[i]}px</span>
          </label>
        ))}
        <label {...part("codeLabel", "block text-sm font-semibold")}>
          {labels.code ?? "CSS para copiar"}
          <input
            readOnly
            value={`box-shadow: ${shadow(values)};`}
            onFocus={(e) => e.target.select()}
            {...part(
              "code",
              "mt-1 w-full rounded-md bg-[#29234d] p-3 font-mono text-xs text-white",
            )}
          />
        </label>
      </div>
    </section>
  );
}
