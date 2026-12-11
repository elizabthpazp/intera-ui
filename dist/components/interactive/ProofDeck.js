"use client";

function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark } from "lucide-react";

/**
 * @typedef {{id:string, label:string, preview:React.ReactNode}} Proof
 * @param {{items:Proof[], value?:string, onChange?:(id:string)=>void, onShortlistChange?:(ids:string[])=>void, label?:string}} props
 */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function ProofDeck(_ref) {
  var items = _ref.items,
    value = _ref.value,
    onChange = _ref.onChange,
    onShortlistChange = _ref.onShortlistChange,
    _ref$label = _ref.label,
    label = _ref$label === void 0 ? "Matriz" : _ref$label;
  var _useState = useState(),
    _useState2 = _slicedToArray(_useState, 2),
    selected = _useState2[0],
    setSelected = _useState2[1];
  var _useState3 = useState([]),
    _useState4 = _slicedToArray(_useState3, 2),
    shortlist = _useState4[0],
    setShortlist = _useState4[1];
  if (!items.length) return null;
  var index = Math.max(0, items.findIndex(function (item) {
    return item.id === (value !== null && value !== void 0 ? value : selected);
  }));
  var current = items[index];
  var saved = items.filter(function (item) {
    return shortlist.includes(item.id);
  });
  var isSaved = shortlist.includes(current.id);
  function choose(id) {
    setSelected(id);
    onChange === null || onChange === void 0 || onChange(id);
  }
  function step(direction) {
    choose(items[(index + direction + items.length) % items.length].id);
  }
  function toggleSaved() {
    var ids = saved.map(function (item) {
      return item.id;
    });
    var next = isSaved ? ids.filter(function (id) {
      return id !== current.id;
    }) : [].concat(_toConsumableArray(ids), [current.id]);
    setShortlist(next);
    onShortlistChange === null || onShortlistChange === void 0 || onShortlistChange(next);
  }
  var arrowClass = "grid h-10 w-10 place-items-center rounded-full border border-current hover:bg-current/10 focus-visible:outline-offset-2 disabled:opacity-30";
  return /*#__PURE__*/_jsxs("section", {
    "aria-label": label,
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mb-4 flex items-baseline justify-between gap-2",
      children: [/*#__PURE__*/_jsx("h3", {
        className: "font-semibold",
        children: label
      }), /*#__PURE__*/_jsxs("span", {
        className: "font-mono text-xs tabular-nums",
        children: [String(index + 1).padStart(2, "0"), " / ", String(items.length).padStart(2, "0")]
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "relative isolate mx-auto px-4 py-2",
      children: [/*#__PURE__*/_jsx("div", {
        "aria-hidden": "true",
        className: "absolute inset-x-5 inset-y-2 -z-10 -rotate-3 rounded-md bg-[#bab7a3]"
      }), /*#__PURE__*/_jsx("div", {
        "aria-hidden": "true",
        className: "absolute inset-x-5 inset-y-2 -z-10 rotate-2 rounded-md bg-[#dedbc6]"
      }), /*#__PURE__*/_jsx("div", {
        className: "relative overflow-hidden rounded-md border border-black/15 bg-[#f6f2dd] shadow-sm motion-safe:animate-fadeIn",
        children: current.preview
      }, current.id), /*#__PURE__*/_jsx("button", {
        type: "button",
        "aria-label": "Marcar ".concat(current.label, " como favorita"),
        "aria-pressed": isSaved,
        title: "Marcar como favorita",
        onClick: toggleSaved,
        className: "absolute right-5 top-3 grid h-9 w-9 place-items-center rounded-full text-[#413d37] hover:bg-black/10 focus-visible:outline-offset-2",
        children: /*#__PURE__*/_jsx(Bookmark, {
          size: 17,
          fill: isSaved ? "currentColor" : "none"
        })
      })]
    }), saved.length > 0 && /*#__PURE__*/_jsxs("div", {
      className: "mt-3 flex flex-wrap items-center gap-2 text-xs",
      children: [/*#__PURE__*/_jsx("span", {
        children: "Favoritas"
      }), saved.map(function (item) {
        return /*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: function onClick() {
            return choose(item.id);
          },
          className: "rounded-full border border-current px-2.5 py-1.5 focus-visible:outline-offset-2",
          children: item.label
        }, item.id);
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "mt-3 flex items-center justify-between gap-3",
      children: [/*#__PURE__*/_jsx("button", {
        type: "button",
        "aria-label": "Matriz anterior",
        className: arrowClass,
        disabled: items.length < 2,
        onClick: function onClick() {
          return step(-1);
        },
        children: /*#__PURE__*/_jsx(ArrowLeft, {
          size: 17
        })
      }), /*#__PURE__*/_jsx("span", {
        "aria-live": "polite",
        "aria-atomic": "true",
        className: "text-sm font-semibold",
        children: current.label
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        "aria-label": "Matriz siguiente",
        className: arrowClass,
        disabled: items.length < 2,
        onClick: function onClick() {
          return step(1);
        },
        children: /*#__PURE__*/_jsx(ArrowRight, {
          size: 17
        })
      })]
    })]
  });
}