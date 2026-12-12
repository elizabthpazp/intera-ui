"use client";
import { appearance } from "../../lib/appearance";
import React, { useEffect, useState } from "react";

const cities = [
  ["Madrid", "Europe/Madrid"],
  ["Ciudad de México", "America/Mexico_City"],
  ["Tokio", "Asia/Tokyo"],
];

/** @param {import("../../lib/appearance").Appearance<"heading"|"controls"|"label"|"input"|"results"|"error"|"row"|"city"|"indicator"|"details"|"time"|"date"|"day"|"night"> & {labels?: Partial<Record<"heading"|"date"|"time"|"error",string>>, locale?:string, headingAs?: "h2"|"h3"|"h4", zones?:string[][], initialDate?:string}} props */
export default function MeridianBoard({
  headingAs: Heading = "h2",
  zones = cities,
  initialDate,
  labels = {},
  locale = "es-ES",
  theme = {},
  ...appearanceProps
}) {
  const part = appearance({ theme, ...appearanceProps });
  const [date, setDate] = useState(initialDate ?? "");
  useEffect(() => {
    if (initialDate === undefined)
      setDate(new Date().toISOString().slice(0, 10));
  }, [initialDate]);
  const [time, setTime] = useState("16:00");
  const instant = new Date(`${date}T${time}:00Z`);
  return (
    <section
      aria-label="MeridianBoard"
      {...part("root", "rounded-3xl bg-[#172746] p-5 text-[#edf2ff] sm:p-7")}
    >
      <Heading {...part("heading", "text-3xl font-serif")}>
        {labels.heading ?? "Una hora, varias ciudades"}
      </Heading>
      <div {...part("controls", "my-5 flex flex-wrap gap-3")}>
        {[
          [labels.date ?? "Fecha UTC", "date", date, setDate],
          [labels.time ?? "Hora UTC", "time", time, setTime],
        ].map(([label, type, value, set]) => (
          <label key={type} {...part("label", "grid gap-1 text-xs")}>
            {label}
            <input
              type={type}
              value={value}
              onChange={(e) => set(e.target.value)}
              {...part(
                "input",
                "rounded-lg bg-[#f1f5ff] px-3 py-2 text-base text-[#172746]",
              )}
            />
          </label>
        ))}
      </div>
      <div {...part("results")} aria-live="polite">
        {Number.isNaN(instant.getTime()) ? (
          <p {...part("error")}>
            {labels.error ?? "Completa la fecha y la hora."}
          </p>
        ) : (
          zones.map(([city, timeZone]) => {
            const local = new Intl.DateTimeFormat(locale, {
              timeZone,
              hour: "2-digit",
              minute: "2-digit",
              hourCycle: "h23",
              numberingSystem: "latn",
            }).format(instant);
            const day =
              Number(local.slice(0, 2)) >= 7 && Number(local.slice(0, 2)) < 19;
            return (
              <div
                key={timeZone + city}
                {...part(
                  "row",
                  "flex flex-wrap items-center justify-between gap-2 border-t border-white/25 py-3",
                )}
              >
                <span {...part("city", "flex items-center gap-2")}>
                  <span
                    aria-hidden="true"
                    {...part(
                      "indicator",
                      `h-4 w-4 rounded-full ${day ? "bg-amber-200" : "border border-blue-200 bg-[#526296]"}`,
                      day
                        ? { backgroundColor: theme.primary }
                        : { backgroundColor: theme.track },
                      day ? "day" : "night",
                    )}
                  />
                  {city}
                </span>
                <div {...part("details", "text-right")}>
                  <b {...part("time", "font-mono text-xl")}>{local}</b>
                  <p {...part("date", "text-xs text-blue-100")}>
                    {new Intl.DateTimeFormat(locale, {
                      timeZone,
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    }).format(instant)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
