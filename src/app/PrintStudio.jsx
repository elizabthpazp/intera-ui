"use client";
import React, { useState } from "react";
import { InkDuos, PressPrint, ProofDeck } from "../components";
import { PrintArtwork } from "../components/interactive/PressPrint";

const palettes = [
  { id: "marine", label: "Ultramar", ink: "#243d9b", overprint: "#ed7156" },
  { id: "berry", label: "Carmín", ink: "#8c2054", overprint: "#ef9250" },
  { id: "forest", label: "Bosque", ink: "#12534a", overprint: "#a8b84b" },
];
const editions = [
  { id: "orbit", label: "Órbita" },
  { id: "fold", label: "Pliegue" },
  { id: "wave", label: "Marea" },
];

export default function PrintStudio({ darkMode }) {
  const [form, setForm] = useState("orbit");
  const [paletteId, setPaletteId] = useState("marine");
  const palette = palettes.find(item => item.id === paletteId);
  const index = editions.findIndex(item => item.id === form);
  const items = editions.map(item => ({
    ...item,
    preview: <PrintArtwork form={item.id} ink="#413d37" overprint="#a49a89" offset={0} className="block h-24 w-full" />,
  }));
  return (
    <section id="taller" lang="es" aria-labelledby="print-studio-title" className="mb-24 scroll-mt-28">
      <h2 id="print-studio-title" className="text-4xl font-black tracking-tighter sm:text-5xl">Taller de impresión</h2>
      <p className={`mb-7 mt-3 max-w-xl text-sm sm:text-base ${darkMode ? "text-gray-300" : "text-gray-600"}`}>Elige una matriz y dos tintas. Arrastra la estampa para desplazar una tinta sobre la otra.</p>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,2.35fr)_minmax(16rem,1fr)] lg:gap-10">
        <PressPrint title={editions[index].label} form={form} edition={String(index + 1).padStart(2, "0")} ink={palette.ink} overprint={palette.overprint} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <ProofDeck items={items} value={form} onChange={setForm} />
          <div className={`border-t pt-5 sm:border-0 sm:pt-0 lg:border-t lg:pt-5 ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
            <InkDuos options={palettes} value={paletteId} onChange={setPaletteId} />
          </div>
        </div>
      </div>
    </section>
  );
}
