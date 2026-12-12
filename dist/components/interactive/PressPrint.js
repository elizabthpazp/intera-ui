"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["title", "form", "ink", "overprint", "edition", "defaultOffset", "onOffsetChange", "labels", "icons", "posterStyle", "theme"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
import { appearance } from "../../lib/appearance";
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

/** @typedef {{paper?:string, brand?:string, editionLabel?:string, brandFont?:string, editionFont?:string, titleFont?:string}} PosterStyle */
var paper = "#f6f2dd";
var sectionCache = new Map();
var paperGrain;
function drawForm(ctx, width, height, _ref) {
  var form = _ref.form,
    ink = _ref.ink,
    overprint = _ref.overprint,
    offset = _ref.offset,
    posterStyle = _ref.posterStyle;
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
      var _posterStyle$paper;
      var path = _step.value.path;
      ctx.fillStyle = (_posterStyle$paper = posterStyle === null || posterStyle === void 0 ? void 0 : posterStyle.paper) !== null && _posterStyle$paper !== void 0 ? _posterStyle$paper : paper;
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
  var _props$posterStyle$pa, _props$posterStyle, _props$posterStyle$br, _props$posterStyle2, _props$posterStyle$br2, _props$posterStyle3, _props$posterStyle$ed, _props$posterStyle4, _props$posterStyle$ed2, _props$posterStyle5, _props$posterStyle$ti, _props$posterStyle6;
  var w = width / height > 1.45 ? 800 : 460;
  var h = height * w / width;
  var pad = w * 0.04;
  ctx.save();
  ctx.scale(width / w, width / w);
  ctx.fillStyle = (_props$posterStyle$pa = (_props$posterStyle = props.posterStyle) === null || _props$posterStyle === void 0 ? void 0 : _props$posterStyle.paper) !== null && _props$posterStyle$pa !== void 0 ? _props$posterStyle$pa : paper;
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
  ctx.font = (_props$posterStyle$br = (_props$posterStyle2 = props.posterStyle) === null || _props$posterStyle2 === void 0 ? void 0 : _props$posterStyle2.brandFont) !== null && _props$posterStyle$br !== void 0 ? _props$posterStyle$br : "bold 14px system-ui";
  ctx.fillText((_props$posterStyle$br2 = (_props$posterStyle3 = props.posterStyle) === null || _props$posterStyle3 === void 0 ? void 0 : _props$posterStyle3.brand) !== null && _props$posterStyle$br2 !== void 0 ? _props$posterStyle$br2 : "Intera Estampas", pad, pad + 10);
  ctx.textAlign = "right";
  ctx.font = (_props$posterStyle$ed = (_props$posterStyle4 = props.posterStyle) === null || _props$posterStyle4 === void 0 ? void 0 : _props$posterStyle4.editionFont) !== null && _props$posterStyle$ed !== void 0 ? _props$posterStyle$ed : "13px monospace";
  ctx.fillText("".concat((_props$posterStyle$ed2 = (_props$posterStyle5 = props.posterStyle) === null || _props$posterStyle5 === void 0 ? void 0 : _props$posterStyle5.editionLabel) !== null && _props$posterStyle$ed2 !== void 0 ? _props$posterStyle$ed2 : "Prueba", " ").concat(props.edition), w - pad, pad + 10);
  ctx.fillRect(pad, pad + 21, w - pad * 2, 1);
  ctx.save();
  ctx.translate(pad, pad + 23);
  drawForm(ctx, w - pad * 2, h - pad * 2 - 80, props);
  ctx.restore();
  ctx.textAlign = "left";
  ctx.fillStyle = props.ink;
  ctx.font = (_props$posterStyle$ti = (_props$posterStyle6 = props.posterStyle) === null || _props$posterStyle6 === void 0 ? void 0 : _props$posterStyle6.titleFont) !== null && _props$posterStyle$ti !== void 0 ? _props$posterStyle$ti : "italic ".concat(Math.round(w * 0.105), "px Georgia, serif");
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

/** @param {{form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string, offset?: number, title?: string, edition?: string, className?: string, posterStyle?:PosterStyle, style?:React.CSSProperties, "data-slot"?:string}} props */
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
    className = _ref2.className,
    posterStyle = _ref2.posterStyle,
    style = _ref2.style,
    slot = _ref2["data-slot"];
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
        edition: edition,
        posterStyle: posterStyle
      });
    }
    draw();
    var observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return function () {
      return observer.disconnect();
    };
  }, [form, ink, overprint, offset, title, edition, posterStyle]);
  return /*#__PURE__*/_jsx("canvas", {
    "aria-hidden": "true",
    ref: ref,
    className: className,
    style: style,
    "data-slot": slot
  });
}

/**
 * @param {import("../../lib/appearance").Appearance<"poster"|"canvas"|"controls"|"label"|"slider"|"value"|"downloadButton"|"error"> & {labels?: Partial<Record<"poster"|"download"|"offset"|"register"|"error",string>>, icons?: Partial<Record<"Download"|"MoveHorizontal",React.ElementType>>, posterStyle?:PosterStyle, title?: string, form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string,
 * edition?: string, defaultOffset?: number, onOffsetChange?: (offset:number)=>void}} props
 */
export default function PressPrint(_ref3) {
  var _icons$Download, _icons$MoveHorizontal, _labels$poster, _labels$register, _labels$offset, _theme$primary, _labels$download, _labels$error;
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
    onOffsetChange = _ref3.onOffsetChange,
    _ref3$labels = _ref3.labels,
    labels = _ref3$labels === void 0 ? {} : _ref3$labels,
    _ref3$icons = _ref3.icons,
    icons = _ref3$icons === void 0 ? {} : _ref3$icons,
    posterStyle = _ref3.posterStyle,
    _ref3$theme = _ref3.theme,
    theme = _ref3$theme === void 0 ? {} : _ref3$theme,
    appearanceProps = _objectWithoutProperties(_ref3, _excluded);
  var DownloadIcon = (_icons$Download = icons.Download) !== null && _icons$Download !== void 0 ? _icons$Download : Download;
  var MoveHorizontalIcon = (_icons$MoveHorizontal = icons.MoveHorizontal) !== null && _icons$MoveHorizontal !== void 0 ? _icons$MoveHorizontal : MoveHorizontal;
  var part = appearance(_objectSpread({
    theme: theme
  }, appearanceProps));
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
      edition: edition,
      posterStyle: posterStyle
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
  return /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("root", "min-w-0")), {}, {
    children: [/*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({
      ref: poster,
      role: "img",
      "aria-label": (_labels$poster = labels.poster) !== null && _labels$poster !== void 0 ? _labels$poster : "Estampa ".concat(title, ", prueba ").concat(edition, ", registro ").concat(offset)
    }, part("poster", "relative aspect-[5/4] touch-pan-y select-none overflow-hidden rounded-lg bg-[#f6f2dd] sm:aspect-video cursor-ew-resize")), {}, {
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
      children: /*#__PURE__*/_jsx(PrintArtwork, _objectSpread({
        posterStyle: posterStyle,
        form: form,
        ink: ink,
        overprint: overprint,
        offset: offset,
        title: title,
        edition: edition
      }, part("canvas", "absolute inset-0 block h-full w-full")))
    })), /*#__PURE__*/_jsxs("label", _objectSpread(_objectSpread({}, part("controls", "mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm")), {}, {
      children: [/*#__PURE__*/_jsx(MoveHorizontalIcon, {
        size: 17,
        "aria-hidden": "true"
      }), /*#__PURE__*/_jsx("span", _objectSpread(_objectSpread({}, part("label", "font-semibold")), {}, {
        children: (_labels$register = labels.register) !== null && _labels$register !== void 0 ? _labels$register : "Registro"
      })), /*#__PURE__*/_jsx("input", _objectSpread({
        type: "range",
        "aria-label": (_labels$offset = labels.offset) !== null && _labels$offset !== void 0 ? _labels$offset : "Registro de tinta",
        min: "-20",
        max: "20",
        step: "1",
        value: offset,
        onChange: function onChange(e) {
          return change(Number(e.target.value));
        }
      }, part("slider", "h-6 min-w-16 flex-1 cursor-ew-resize", {
        accentColor: (_theme$primary = theme.primary) !== null && _theme$primary !== void 0 ? _theme$primary : "currentColor"
      }))), /*#__PURE__*/_jsxs("span", _objectSpread(_objectSpread({}, part("value", "w-12 text-right font-mono tabular-nums")), {}, {
        children: [offset > 0 ? "+" : "", offset, " u"]
      }))]
    })), /*#__PURE__*/_jsxs("button", _objectSpread(_objectSpread({
      type: "button",
      onClick: download
    }, part("downloadButton", "mt-4 inline-flex items-center gap-2 rounded-full bg-[#243d9b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#192b75] focus-visible:outline-offset-2", {
      backgroundColor: theme.primary
    })), {}, {
      children: [/*#__PURE__*/_jsx(DownloadIcon, {
        size: 16,
        "aria-hidden": "true"
      }), " ", (_labels$download = labels.download) !== null && _labels$download !== void 0 ? _labels$download : "Descargar PNG"]
    })), exportError && /*#__PURE__*/_jsx("p", _objectSpread(_objectSpread({
      role: "alert"
    }, part("error", "mt-2 text-sm")), {}, {
      children: (_labels$error = labels.error) !== null && _labels$error !== void 0 ? _labels$error : "No se pudo generar la estampa. Intenta descargarla de nuevo."
    }))]
  }));
}