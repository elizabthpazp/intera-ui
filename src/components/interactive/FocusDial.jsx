"use client";
import { appearance } from "../../lib/appearance";
import React, { useEffect, useRef, useState } from "react";

/** @param {import("../../lib/appearance").Appearance<"heading"|"ring"|"timer"|"status"|"controls"|"toggleButton"|"resetButton"|"running"> & {labels?: Partial<Record<"heading"|"complete"|"running"|"ready"|"paused"|"pause"|"start"|"resume"|"reset",string>>, headingAs?: "h2"|"h3"|"h4", minutes?:number, onComplete?:()=>void}} props */
export default function FocusDial({
  headingAs: Heading = "h2",
  minutes = 25,
  onComplete,
  labels = {},
  theme = {},
  ...appearanceProps
}) {
  const part = appearance({ theme, ...appearanceProps });
  const duration = Math.max(1, Math.round(minutes * 60));
  const [remaining, setRemaining] = useState(duration);
  const [end, setEnd] = useState(null);
  const callback = useRef(onComplete);
  useEffect(() => {
    callback.current = onComplete;
  }, [onComplete]);
  useEffect(() => {
    if (end === null) return;
    function tick() {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRemaining(left);
      if (!left) {
        clearInterval(timer);
        setEnd(null);
        callback.current?.();
      }
    }
    const timer = setInterval(tick, 200);
    return () => clearInterval(timer);
  }, [end]);
  return (
    <section
      aria-label="FocusDial"
      {...part(
        "root",
        "rounded-[2rem] bg-[#133f45] p-6 text-center text-[#def4ec]",
      )}
    >
      <Heading {...part("heading", "text-2xl font-semibold")}>
        {labels.heading ?? "Tiempo de enfoque"}
      </Heading>
      <div
        {...part(
          "ring",
          "mx-auto my-5 grid h-44 w-44 place-items-center rounded-full p-2",
          {
            background: `conic-gradient(${theme.primary ?? "#f5bd82"} ${(remaining / duration) * 360}deg,${theme.track ?? "#326369"} 0)`,
          },
        )}
      >
        <div
          role="timer"
          {...part(
            "timer",
            "grid h-full w-full place-content-center rounded-full bg-[#133f45] font-mono text-4xl tabular-nums",
            { background: theme.background ?? theme.backgroundColor },
          )}
        >
          {String(Math.floor(remaining / 60)).padStart(2, "0")}:
          {String(remaining % 60).padStart(2, "0")}
        </div>
      </div>
      <p aria-live="polite" {...part("status", "mb-4 text-sm")}>
        {!remaining
          ? (labels.complete ?? "Sesión completada")
          : end
            ? (labels.running ?? "Sesión en curso")
            : remaining === duration
              ? (labels.ready ?? "Listo para empezar")
              : (labels.paused ?? "Sesión en pausa")}
      </p>
      <div {...part("controls", "flex flex-wrap justify-center gap-2")}>
        <button
          type="button"
          {...part(
            "toggleButton",
            "rounded-full bg-[#f5bd82] px-5 py-2 font-semibold text-[#15373a]",
            { backgroundColor: theme.primary },
            end ? "running" : undefined,
          )}
          onClick={() => {
            if (end) {
              setRemaining(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
              setEnd(null);
            } else {
              const seconds = remaining || duration;
              setRemaining(seconds);
              setEnd(Date.now() + seconds * 1000);
            }
          }}
        >
          {end
            ? (labels.pause ?? "Pausar")
            : remaining === duration || !remaining
              ? (labels.start ?? "Iniciar")
              : (labels.resume ?? "Continuar")}
        </button>
        <button
          type="button"
          {...part(
            "resetButton",
            "rounded-full border border-white/60 px-4 py-2",
          )}
          onClick={() => {
            setEnd(null);
            setRemaining(duration);
          }}
        >
          {labels.reset ?? "Reiniciar"}
        </button>
      </div>
    </section>
  );
}
