"use client";
import React, { useEffect, useRef, useState } from "react";

/** @param {{headingAs?: "h2"|"h3"|"h4", minutes?:number, onComplete?:()=>void}} props */
export default function FocusDial({
  headingAs: Heading = "h2",
  minutes = 25,
  onComplete,
}) {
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
      className="rounded-[2rem] bg-[#133f45] p-6 text-center text-[#def4ec]"
    >
      <Heading className="text-2xl font-semibold">Tiempo de enfoque</Heading>
      <div
        className="mx-auto my-5 grid h-44 w-44 place-items-center rounded-full p-2"
        style={{
          background: `conic-gradient(#f5bd82 ${(remaining / duration) * 360}deg,#326369 0)`,
        }}
      >
        <div
          role="timer"
          className="grid h-full w-full place-content-center rounded-full bg-[#133f45] font-mono text-4xl tabular-nums"
        >
          {String(Math.floor(remaining / 60)).padStart(2, "0")}:
          {String(remaining % 60).padStart(2, "0")}
        </div>
      </div>
      <p aria-live="polite" className="mb-4 text-sm">
        {!remaining
          ? "Sesión completada"
          : end
            ? "Sesión en curso"
            : remaining === duration
              ? "Listo para empezar"
              : "Sesión en pausa"}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          className="rounded-full bg-[#f5bd82] px-5 py-2 font-semibold text-[#15373a]"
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
            ? "Pausar"
            : remaining === duration || !remaining
              ? "Iniciar"
              : "Continuar"}
        </button>
        <button
          type="button"
          className="rounded-full border border-white/60 px-4 py-2"
          onClick={() => {
            setEnd(null);
            setRemaining(duration);
          }}
        >
          Reiniciar
        </button>
      </div>
    </section>
  );
}
