"use client";
import { appearance } from "../../lib/appearance";
import React, { useEffect, useRef, useState } from "react";
import { Download, MoveHorizontal } from "lucide-react";

// Project cross-sections of a bent tube onto paper, from back to front.
function makeSections(form) {
  const sections = [];
  const turn = Math.PI * 2;
  for (let i = 0; i < 96; i++) {
    const t = (i * turn) / 96;
    const fold = form === "fold" ? Math.sin(2 * t) : 0;
    const wave = form === "wave" ? Math.cos(3 * t) : 0;
    const radius = 89 + wave * 15;
    const tube = 34 + fold * 13 + wave * 5;
    const path = new Path2D();
    for (let j = 0; j <= 64; j++) {
      const a = (j * turn) / 64;
      const radial = radius + tube * Math.cos(a);
      const x = radial * Math.cos(t);
      const y =
        radial * Math.sin(t) * 0.55 + (tube * Math.sin(a) + fold * 45) * 0.84;
      const u = x * 0.91 + y * 0.42;
      const v = y * 0.91 - x * 0.42;
      if (j === 0) path.moveTo(u, v);
      else path.lineTo(u, v);
    }
    path.closePath();
    sections.push({ path, depth: -radius * Math.sin(t) * 0.84 + fold * 25 });
  }
  return sections.sort((a, b) => a.depth - b.depth);
}

/** @typedef {{paper?:string, brand?:string, editionLabel?:string, brandFont?:string, editionFont?:string, titleFont?:string}} PosterStyle */
const paper = "#f6f2dd";
const sectionCache = new Map();
let paperGrain;

function drawForm(
  ctx,
  width,
  height,
  { form, ink, overprint, offset, posterStyle },
) {
  const shape = ["orbit", "fold", "wave"].includes(form) ? form : "orbit";
  if (!sectionCache.has(shape)) sectionCache.set(shape, makeSections(shape));
  const scale = Math.min(width / 312, height / 212);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.lineWidth = 1.5;
  for (const { path } of sectionCache.get(shape)) {
    ctx.fillStyle = posterStyle?.paper ?? paper;
    ctx.fill(path);
    ctx.save();
    ctx.translate(offset * 0.85, offset * 0.35);
    ctx.strokeStyle = overprint;
    ctx.lineWidth = 2.5;
    ctx.stroke(path);
    ctx.restore();
    ctx.strokeStyle = ink;
    ctx.stroke(path);
  }
  ctx.restore();
}

// Draw in the same logical units for the preview and high-resolution output.
function drawPoster(ctx, width, height, props) {
  const w = width / height > 1.45 ? 800 : 460;
  const h = (height * w) / width;
  const pad = w * 0.04;
  ctx.save();
  ctx.scale(width / w, width / w);
  ctx.fillStyle = props.posterStyle?.paper ?? paper;
  ctx.fillRect(0, 0, w, h);
  if (!paperGrain) {
    paperGrain = document.createElement("canvas");
    paperGrain.width = paperGrain.height = 4;
    const dot = paperGrain.getContext("2d");
    dot.fillStyle = "#44392018";
    dot.fillRect(2, 2, 1, 1);
  }
  ctx.fillStyle = ctx.createPattern(paperGrain, "repeat");
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = props.ink;
  ctx.font = props.posterStyle?.brandFont ?? "bold 14px system-ui";
  ctx.fillText(props.posterStyle?.brand ?? "Intera Estampas", pad, pad + 10);
  ctx.textAlign = "right";
  ctx.font = props.posterStyle?.editionFont ?? "13px monospace";
  ctx.fillText(
    `${props.posterStyle?.editionLabel ?? "Prueba"} ${props.edition}`,
    w - pad,
    pad + 10,
  );
  ctx.fillRect(pad, pad + 21, w - pad * 2, 1);
  ctx.save();
  ctx.translate(pad, pad + 23);
  drawForm(ctx, w - pad * 2, h - pad * 2 - 80, props);
  ctx.restore();
  ctx.textAlign = "left";
  ctx.fillStyle = props.ink;
  ctx.font =
    props.posterStyle?.titleFont ??
    `italic ${Math.round(w * 0.105)}px Georgia, serif`;
  ctx.fillText(props.title, pad, h - pad, w - pad * 2 - 65);
  ctx.globalCompositeOperation = "multiply";
  for (const [i, color] of [props.ink, props.overprint].entries()) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(w - pad - 30 + i * 18, h - pad - 10, 13, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** @param {{form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string, offset?: number, title?: string, edition?: string, className?: string, posterStyle?:PosterStyle, style?:React.CSSProperties, "data-slot"?:string}} props */
export function PrintArtwork({
  form = "orbit",
  ink = "#243d9b",
  overprint = "#ed7156",
  offset = 5,
  title,
  edition,
  className,
  posterStyle,
  style,
  "data-slot": slot,
}) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    function draw() {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const paint = title === undefined ? drawForm : drawPoster;
      paint(ctx, canvas.width, canvas.height, {
        form,
        ink,
        overprint,
        offset,
        title,
        edition,
        posterStyle,
      });
    }
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [form, ink, overprint, offset, title, edition, posterStyle]);
  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      className={className}
      style={style}
      data-slot={slot}
    />
  );
}

/**
 * @param {import("../../lib/appearance").Appearance<"poster"|"canvas"|"controls"|"label"|"slider"|"value"|"downloadButton"|"error"> & {labels?: Partial<Record<"poster"|"download"|"offset"|"register"|"error",string>>, icons?: Partial<Record<"Download"|"MoveHorizontal",React.ElementType>>, posterStyle?:PosterStyle, title?: string, form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string,
 * edition?: string, defaultOffset?: number, onOffsetChange?: (offset:number)=>void}} props
 */
export default function PressPrint({
  title = "Órbita",
  form = "orbit",
  ink = "#243d9b",
  overprint = "#ed7156",
  edition = "01",
  defaultOffset = 5,
  onOffsetChange,
  labels = {},
  icons = {},
  posterStyle,
  theme = {},
  ...appearanceProps
}) {
  const DownloadIcon = icons.Download ?? Download;
  const MoveHorizontalIcon = icons.MoveHorizontal ?? MoveHorizontal;
  const part = appearance({ theme, ...appearanceProps });
  const [offset, setOffset] = useState(() =>
    Math.max(-20, Math.min(20, Math.round(defaultOffset))),
  );
  const drag = useRef(null);
  const poster = useRef(null);
  const [exportError, setExportError] = useState(false);
  function download() {
    const { width, height } = poster.current.getBoundingClientRect();
    const canvas = document.createElement("canvas");
    canvas.width = 2400;
    canvas.height = Math.round((2400 * height) / width);
    setExportError(false);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setExportError(true);
      return;
    }
    drawPoster(ctx, canvas.width, canvas.height, {
      form,
      ink,
      overprint,
      offset,
      title,
      edition,
      posterStyle,
    });
    canvas.toBlob((blob) => {
      if (!blob) {
        setExportError(true);
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `intera-${title}-${edition}.png`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  }
  function change(value) {
    setOffset(value);
    onOffsetChange?.(value);
  }
  function move(event) {
    if (drag.current?.id !== event.pointerId) return;
    const distance =
      (event.clientX - drag.current.x) / event.currentTarget.clientWidth;
    change(
      Math.max(
        -20,
        Math.min(20, Math.round(drag.current.offset + distance * 60)),
      ),
    );
  }
  return (
    <div {...part("root", "min-w-0")}>
      <div
        ref={poster}
        role="img"
        aria-label={
          labels.poster ??
          `Estampa ${title}, prueba ${edition}, registro ${offset}`
        }
        {...part(
          "poster",
          "relative aspect-[5/4] touch-pan-y select-none overflow-hidden rounded-lg bg-[#f6f2dd] sm:aspect-video cursor-ew-resize",
        )}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          drag.current = { id: e.pointerId, x: e.clientX, offset };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={move}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <PrintArtwork
          posterStyle={posterStyle}
          form={form}
          ink={ink}
          overprint={overprint}
          offset={offset}
          title={title}
          edition={edition}
          {...part("canvas", "absolute inset-0 block h-full w-full")}
        />
      </div>
      <label
        {...part(
          "controls",
          "mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm",
        )}
      >
        <MoveHorizontalIcon size={17} aria-hidden="true" />
        <span {...part("label", "font-semibold")}>
          {labels.register ?? "Registro"}
        </span>
        <input
          type="range"
          aria-label={labels.offset ?? "Registro de tinta"}
          min="-20"
          max="20"
          step="1"
          value={offset}
          onChange={(e) => change(Number(e.target.value))}
          {...part("slider", "h-6 min-w-16 flex-1 cursor-ew-resize", {
            accentColor: theme.primary ?? "currentColor",
          })}
        />
        <span {...part("value", "w-12 text-right font-mono tabular-nums")}>
          {offset > 0 ? "+" : ""}
          {offset} u
        </span>
      </label>
      <button
        type="button"
        onClick={download}
        {...part(
          "downloadButton",
          "mt-4 inline-flex items-center gap-2 rounded-full bg-[#243d9b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#192b75] focus-visible:outline-offset-2",
          { backgroundColor: theme.primary },
        )}
      >
        <DownloadIcon size={16} aria-hidden="true" />{" "}
        {labels.download ?? "Descargar PNG"}
      </button>
      {exportError && (
        <p role="alert" {...part("error", "mt-2 text-sm")}>
          {labels.error ??
            "No se pudo generar la estampa. Intenta descargarla de nuevo."}
        </p>
      )}
    </div>
  );
}
