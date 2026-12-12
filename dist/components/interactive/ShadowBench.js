"use client";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useState } from "react";

/** @param {{headingAs?: "h2"|"h3"|"h4", color?:string, onChange?:(shadow:string)=>void}} props */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function ShadowBench(_ref) {
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? "#454077" : _ref$color,
    _onChange = _ref.onChange;
  var _useState = useState([12, 16, 24]),
    _useState2 = _slicedToArray(_useState, 2),
    values = _useState2[0],
    setValues = _useState2[1];
  var shadow = function shadow(a) {
    return "".concat(a[0], "px ").concat(a[1], "px ").concat(a[2], "px ").concat(color);
  };
  return /*#__PURE__*/_jsxs("section", {
    "aria-label": "ShadowBench",
    className: "overflow-hidden rounded-3xl bg-[#e5e1fa] text-[#29234d]",
    children: [/*#__PURE__*/_jsx(Heading, {
      className: "px-6 pt-5 text-2xl font-bold tracking-tight",
      children: "Editor de sombras"
    }), /*#__PURE__*/_jsx("div", {
      className: "grid h-44 place-items-center overflow-hidden",
      style: {
        backgroundImage: "radial-gradient(#87819b 1px, transparent 1px)",
        backgroundSize: "12px 12px"
      },
      children: /*#__PURE__*/_jsx("div", {
        role: "img",
        "aria-label": "Vista previa",
        className: "h-20 w-28 rounded-2xl border border-white bg-[#faf9ff]",
        style: {
          boxShadow: shadow(values)
        }
      })
    }), /*#__PURE__*/_jsxs("div", {
      className: "space-y-3 bg-[#f7f5ff] p-5",
      children: [["Horizontal", "Vertical", "Desenfoque"].map(function (label, i) {
        return /*#__PURE__*/_jsxs("label", {
          className: "grid grid-cols-[6rem_1fr_3rem] items-center gap-2 text-sm",
          children: [label, /*#__PURE__*/_jsx("input", {
            type: "range",
            min: i === 2 ? 0 : -40,
            max: i === 2 ? 60 : 40,
            value: values[i],
            className: "w-full accent-violet-800",
            onChange: function onChange(e) {
              var next = values.map(function (v, index) {
                return index === i ? Number(e.target.value) : v;
              });
              setValues(next);
              _onChange === null || _onChange === void 0 || _onChange(shadow(next));
            }
          }), /*#__PURE__*/_jsxs("span", {
            className: "text-right",
            children: [values[i], "px"]
          })]
        }, label);
      }), /*#__PURE__*/_jsxs("label", {
        className: "block text-sm font-semibold",
        children: ["CSS para copiar", /*#__PURE__*/_jsx("input", {
          readOnly: true,
          value: "box-shadow: ".concat(shadow(values), ";"),
          onFocus: function onFocus(e) {
            return e.target.select();
          },
          className: "mt-1 w-full rounded-md bg-[#29234d] p-3 font-mono text-xs text-white"
        })]
      })]
    })]
  });
}