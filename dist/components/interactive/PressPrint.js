"use client";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
import React, { useEffect, useRef, useState } from "react";
import { Download, MoveHorizontal } from "lucide-react";

// Project cross-sections of a bent tube onto paper, from back to front.
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function makeSections(form) {
  var sections = [];
  var turn = Math.PI * 2;
  for (var i = 0; i < 96; i++) {
    var t = i * turn / 96;
    var fold = form === "fold" ? Math.sin(2 * t) : 0;
    var wave = form === "wave" ? Math.cos(3 * t) : 0;
    var radius = 89 + wave * 15;
    var tube = 34 + fold * 13 + wave * 5;
    var path = new Path2D();
    for (var j = 0; j <= 64; j++) {
      var a = j * turn / 64;
      var radial = radius + tube * Math.cos(a);
      var x = radial * Math.cos(t);
      var y = radial * Math.sin(t) * 0.55 + (tube * Math.sin(a) + fold * 45) * 0.84;
      var u = x * 0.91 + y * 0.42;
      var v = y * 0.91 - x * 0.42;
      if (j === 0) path.moveTo(u, v);else path.lineTo(u, v);
    }
    path.closePath();
    sections.push({
      path: path,
      depth: -radius * Math.sin(t) * 0.84 + fold * 25
    });
  }
  return sections.sort(function (a, b) {
    return a.depth - b.depth;
  });
}
var paper = "#f6f2dd";
var sectionCache = new Map();
var paperGrain;
function drawForm(ctx, width, height, _ref) {
  var form = _ref.form,
    ink = _ref.ink,
    overprint = _ref.overprint,
    offset = _ref.offset;
  var shape = ["orbit", "fold", "wave"].includes(form) ? form : "orbit";
  if (!sectionCache.has(shape)) sectionCache.set(shape, makeSections(shape));
  var scale = Math.min(width / 312, height / 212);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.lineWidth = 1.5;
  var _iterator = _createForOfIteratorHelper(sectionCache.get(shape)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var path = _step.value.path;
      ctx.fillStyle = paper;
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
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  ctx.restore();
}

// Draw in the same logical units for the preview and high-resolution output.
function drawPoster(ctx, width, height, props) {
  var w = width / height > 1.45 ? 800 : 460;
  var h = height * w / width;
  var pad = w * 0.04;
  ctx.save();
  ctx.scale(width / w, width / w);
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);
  if (!paperGrain) {
    paperGrain = document.createElement("canvas");
    paperGrain.width = paperGrain.height = 4;
    var dot = paperGrain.getContext("2d");
    dot.fillStyle = "#44392018";
    dot.fillRect(2, 2, 1, 1);
  }
  ctx.fillStyle = ctx.createPattern(paperGrain, "repeat");
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = props.ink;
  ctx.font = "bold 14px system-ui";
  ctx.fillText("Intera Estampas", pad, pad + 10);
  ctx.textAlign = "right";
  ctx.font = "13px monospace";
  ctx.fillText("Prueba ".concat(props.edition), w - pad, pad + 10);
  ctx.fillRect(pad, pad + 21, w - pad * 2, 1);
  ctx.save();
  ctx.translate(pad, pad + 23);
  drawForm(ctx, w - pad * 2, h - pad * 2 - 80, props);
  ctx.restore();
  ctx.textAlign = "left";
  ctx.fillStyle = props.ink;
  ctx.font = "italic ".concat(Math.round(w * 0.105), "px Georgia, serif");
  ctx.fillText(props.title, pad, h - pad, w - pad * 2 - 65);
  ctx.globalCompositeOperation = "multiply";
  var _iterator2 = _createForOfIteratorHelper([props.ink, props.overprint].entries()),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var _step2$value = _slicedToArray(_step2.value, 2),
        i = _step2$value[0],
        color = _step2$value[1];
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(w - pad - 30 + i * 18, h - pad - 10, 13, 0, Math.PI * 2);
      ctx.fill();
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  ctx.restore();
}

/** @param {{form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string, offset?: number, title?: string, edition?: string, className?: string}} props */
export function PrintArtwork(_ref2) {
  var _ref2$form = _ref2.form,
    form = _ref2$form === void 0 ? "orbit" : _ref2$form,
    _ref2$ink = _ref2.ink,
    ink = _ref2$ink === void 0 ? "#243d9b" : _ref2$ink,
    _ref2$overprint = _ref2.overprint,
    overprint = _ref2$overprint === void 0 ? "#ed7156" : _ref2$overprint,
    _ref2$offset = _ref2.offset,
    offset = _ref2$offset === void 0 ? 5 : _ref2$offset,
    title = _ref2.title,
    edition = _ref2.edition,
    className = _ref2.className;
  var ref = useRef(null);
  useEffect(function () {
    var canvas = ref.current;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    function draw() {
      var _canvas$getBoundingCl = canvas.getBoundingClientRect(),
        width = _canvas$getBoundingCl.width,
        height = _canvas$getBoundingCl.height;
      if (!width || !height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      var paint = title === undefined ? drawForm : drawPoster;
      paint(ctx, canvas.width, canvas.height, {
        form: form,
        ink: ink,
        overprint: overprint,
        offset: offset,
        title: title,
        edition: edition
      });
    }
    draw();
    var observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return function () {
      return observer.disconnect();
    };
  }, [form, ink, overprint, offset, title, edition]);
  return /*#__PURE__*/_jsx("canvas", {
    "aria-hidden": "true",
    ref: ref,
    className: className
  });
}

/**
 * @param {{title?: string, form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string,
 * edition?: string, defaultOffset?: number, onOffsetChange?: (offset:number)=>void}} props
 */
export default function PressPrint(_ref3) {
  var _ref3$title = _ref3.title,
    title = _ref3$title === void 0 ? "Órbita" : _ref3$title,
    _ref3$form = _ref3.form,
    form = _ref3$form === void 0 ? "orbit" : _ref3$form,
    _ref3$ink = _ref3.ink,
    ink = _ref3$ink === void 0 ? "#243d9b" : _ref3$ink,
    _ref3$overprint = _ref3.overprint,
    overprint = _ref3$overprint === void 0 ? "#ed7156" : _ref3$overprint,
    _ref3$edition = _ref3.edition,
    edition = _ref3$edition === void 0 ? "01" : _ref3$edition,
    _ref3$defaultOffset = _ref3.defaultOffset,
    defaultOffset = _ref3$defaultOffset === void 0 ? 5 : _ref3$defaultOffset,
    onOffsetChange = _ref3.onOffsetChange;
  var _useState = useState(function () {
      return Math.max(-20, Math.min(20, Math.round(defaultOffset)));
    }),
    _useState2 = _slicedToArray(_useState, 2),
    offset = _useState2[0],
    setOffset = _useState2[1];
  var drag = useRef(null);
  var poster = useRef(null);
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    exportError = _useState4[0],
    setExportError = _useState4[1];
  function download() {
    var _poster$current$getBo = poster.current.getBoundingClientRect(),
      width = _poster$current$getBo.width,
      height = _poster$current$getBo.height;
    var canvas = document.createElement("canvas");
    canvas.width = 2400;
    canvas.height = Math.round(2400 * height / width);
    setExportError(false);
    var ctx = canvas.getContext("2d");
    if (!ctx) {
      setExportError(true);
      return;
    }
    drawPoster(ctx, canvas.width, canvas.height, {
      form: form,
      ink: ink,
      overprint: overprint,
      offset: offset,
      title: title,
      edition: edition
    });
    canvas.toBlob(function (blob) {
      if (!blob) {
        setExportError(true);
        return;
      }
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "intera-".concat(title, "-").concat(edition, ".png");
      link.click();
      window.setTimeout(function () {
        return URL.revokeObjectURL(url);
      }, 1000);
    }, "image/png");
  }
  function change(value) {
    setOffset(value);
    onOffsetChange === null || onOffsetChange === void 0 || onOffsetChange(value);
  }
  function move(event) {
    var _drag$current;
    if (((_drag$current = drag.current) === null || _drag$current === void 0 ? void 0 : _drag$current.id) !== event.pointerId) return;
    var distance = (event.clientX - drag.current.x) / event.currentTarget.clientWidth;
    change(Math.max(-20, Math.min(20, Math.round(drag.current.offset + distance * 60))));
  }
  return /*#__PURE__*/_jsxs("div", {
    className: "min-w-0",
    children: [/*#__PURE__*/_jsx("div", {
      ref: poster,
      role: "img",
      "aria-label": "Estampa ".concat(title, ", prueba ").concat(edition, ", registro ").concat(offset),
      className: "relative aspect-[5/4] touch-pan-y select-none overflow-hidden rounded-lg bg-[#f6f2dd] sm:aspect-video cursor-ew-resize",
      onPointerDown: function onPointerDown(e) {
        if (!e.isPrimary || e.button !== 0) return;
        drag.current = {
          id: e.pointerId,
          x: e.clientX,
          offset: offset
        };
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: move,
      onLostPointerCapture: function onLostPointerCapture() {
        drag.current = null;
      },
      children: /*#__PURE__*/_jsx(PrintArtwork, {
        form: form,
        ink: ink,
        overprint: overprint,
        offset: offset,
        title: title,
        edition: edition,
        className: "absolute inset-0 block h-full w-full"
      })
    }), /*#__PURE__*/_jsxs("label", {
      className: "mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm",
      children: [/*#__PURE__*/_jsx(MoveHorizontal, {
        size: 17,
        "aria-hidden": "true"
      }), /*#__PURE__*/_jsx("span", {
        className: "font-semibold",
        children: "Registro"
      }), /*#__PURE__*/_jsx("input", {
        type: "range",
        "aria-label": "Registro de tinta",
        min: "-20",
        max: "20",
        step: "1",
        value: offset,
        onChange: function onChange(e) {
          return change(Number(e.target.value));
        },
        className: "h-6 min-w-16 flex-1 cursor-ew-resize",
        style: {
          accentColor: "currentColor"
        }
      }), /*#__PURE__*/_jsxs("span", {
        className: "w-12 text-right font-mono tabular-nums",
        children: [offset > 0 ? "+" : "", offset, " u"]
      })]
    }), /*#__PURE__*/_jsxs("button", {
      type: "button",
      onClick: download,
      className: "mt-4 inline-flex items-center gap-2 rounded-full bg-[#243d9b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#192b75] focus-visible:outline-offset-2",
      children: [/*#__PURE__*/_jsx(Download, {
        size: 16,
        "aria-hidden": "true"
      }), " Descargar PNG"]
    }), exportError && /*#__PURE__*/_jsx("p", {
      role: "alert",
      className: "mt-2 text-sm",
      children: "No se pudo generar la estampa. Intenta descargarla de nuevo."
    })]
  });
}