"use client";
import React, { useEffect, useState } from "react";

const cities = [
  ["Madrid", "Europe/Madrid"],
  ["Ciudad de México", "America/Mexico_City"],
  ["Tokio", "Asia/Tokyo"],
];

/** @param {{headingAs?: "h2"|"h3"|"h4", zones?:string[][], initialDate?:string}} props */
export default function MeridianBoard({
  headingAs: Heading = "h2",
  zones = cities,
  initialDate,
}) {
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
      className="rounded-3xl bg-[#172746] p-5 text-[#edf2ff] sm:p-7"
    >
      <Heading className="text-3xl font-serif">
        Una hora, varias ciudades
      </Heading>
      <div className="my-5 flex flex-wrap gap-3">
        {[
          ["Fecha UTC", "date", date, setDate],
          ["Hora UTC", "time", time, setTime],
        ].map(([label, type, value, set]) => (
          <label key={type} className="grid gap-1 text-xs">
            {label}
            <input
              type={type}
              value={value}
              onChange={(e) => set(e.target.value)}
              className="rounded-lg bg-[#f1f5ff] px-3 py-2 text-base text-[#172746]"
            />
          </label>
        ))}
      </div>
      <div aria-live="polite">
        {Number.isNaN(instant.getTime()) ? (
          <p>Completa la fecha y la hora.</p>
        ) : (
          zones.map(([city, timeZone]) => {
            const local = new Intl.DateTimeFormat("es-ES", {
              timeZone,
              hour: "2-digit",
              minute: "2-digit",
              hourCycle: "h23",
            }).format(instant);
            const day =
              Number(local.slice(0, 2)) >= 7 && Number(local.slice(0, 2)) < 19;
            return (
              <div
                key={timeZone + city}
                className="flex flex-wrap items-center justify-between gap-2 border-t border-white/25 py-3"
              >
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-4 w-4 rounded-full ${day ? "bg-amber-200" : "border border-blue-200 bg-[#526296]"}`}
                  />
                  {city}
                </span>
                <div className="text-right">
                  <b className="font-mono text-xl">{local}</b>
                  <p className="text-xs text-blue-100">
                    {new Intl.DateTimeFormat("es-ES", {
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
