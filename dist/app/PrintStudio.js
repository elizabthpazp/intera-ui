"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useState } from "react";
import { InkDuos, PressPrint, ProofDeck } from "../components";
import { PrintArtwork } from "../components/interactive/PressPrint";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var palettes = [{
  id: "marine",
  label: "Ultramar",
  ink: "#243d9b",
  overprint: "#ed7156"
}, {
  id: "berry",
  label: "Carmín",
  ink: "#8c2054",
  overprint: "#ef9250"
}, {
  id: "forest",
  label: "Bosque",
  ink: "#12534a",
  overprint: "#a8b84b"
}];
var editions = [{
  id: "orbit",
  label: "Órbita"
}, {
  id: "fold",
  label: "Pliegue"
}, {
  id: "wave",
  label: "Marea"
}];
export default function PrintStudio(_ref) {
  var darkMode = _ref.darkMode;
  var _useState = useState("orbit"),
    _useState2 = _slicedToArray(_useState, 2),
    form = _useState2[0],
    setForm = _useState2[1];
  var _useState3 = useState("marine"),
    _useState4 = _slicedToArray(_useState3, 2),
    paletteId = _useState4[0],
    setPaletteId = _useState4[1];
  var palette = palettes.find(function (item) {
    return item.id === paletteId;
  });
  var index = editions.findIndex(function (item) {
    return item.id === form;
  });
  var items = editions.map(function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      preview: /*#__PURE__*/_jsx(PrintArtwork, {
        form: item.id,
        ink: "#413d37",
        overprint: "#a49a89",
        offset: 0,
        className: "block h-24 w-full"
      })
    });
  });
  return /*#__PURE__*/_jsxs("section", {
    id: "taller",
    lang: "es",
    "aria-labelledby": "print-studio-title",
    className: "mb-24 scroll-mt-28",
    children: [/*#__PURE__*/_jsx("h2", {
      id: "print-studio-title",
      className: "text-4xl font-black tracking-tighter sm:text-5xl",
      children: "Taller de impresi\xF3n"
    }), /*#__PURE__*/_jsx("p", {
      className: "mb-7 mt-3 max-w-xl text-sm sm:text-base ".concat(darkMode ? "text-gray-300" : "text-gray-600"),
      children: "Elige una matriz y dos tintas. Arrastra la estampa para desplazar una tinta sobre la otra."
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid items-start gap-7 lg:grid-cols-[minmax(0,2.35fr)_minmax(16rem,1fr)] lg:gap-10",
      children: [/*#__PURE__*/_jsx(PressPrint, {
        title: editions[index].label,
        form: form,
        edition: String(index + 1).padStart(2, "0"),
        ink: palette.ink,
        overprint: palette.overprint
      }), /*#__PURE__*/_jsxs("div", {
        className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-1",
        children: [/*#__PURE__*/_jsx(ProofDeck, {
          items: items,
          value: form,
          onChange: setForm
        }), /*#__PURE__*/_jsx("div", {
          className: "border-t pt-5 sm:border-0 sm:pt-0 lg:border-t lg:pt-5 ".concat(darkMode ? "border-gray-700" : "border-gray-200"),
          children: /*#__PURE__*/_jsx(InkDuos, {
            options: palettes,
            value: paletteId,
            onChange: setPaletteId
          })
        })]
      })]
    })]
  });
}