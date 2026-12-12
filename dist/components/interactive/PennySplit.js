"use client";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useState } from "react";

/** @param {{headingAs?: "h2"|"h3"|"h4", initialAmount?:number, currency?:string}} props */
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export default function PennySplit(_ref) {
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$initialAmount = _ref.initialAmount,
    initialAmount = _ref$initialAmount === void 0 ? 43.5 : _ref$initialAmount,
    _ref$currency = _ref.currency,
    currency = _ref$currency === void 0 ? "EUR" : _ref$currency;
  var _useState = useState(String(initialAmount)),
    _useState2 = _slicedToArray(_useState, 2),
    amount = _useState2[0],
    setAmount = _useState2[1];
  var _useState3 = useState(3),
    _useState4 = _slicedToArray(_useState3, 2),
    people = _useState4[0],
    setPeople = _useState4[1];
  var _useState5 = useState(0),
    _useState6 = _slicedToArray(_useState5, 2),
    tip = _useState6[0],
    setTip = _useState6[1];
  var money = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: currency
  });
  var unit = Math.pow(10, money.resolvedOptions().maximumFractionDigits);
  var base = Math.round(Number(amount) * unit);
  var total = base + Math.round(base * tip / 100);
  var valid = amount.trim() !== "" && Number(amount) >= 0 && Number.isSafeInteger(total);
  var each = Math.floor(total / people),
    extra = total % people;
  return /*#__PURE__*/_jsxs("section", {
    "aria-label": "PennySplit",
    className: "mx-auto max-w-lg rounded-t-2xl border-b-4 border-dashed border-[#abbaa9] bg-[#edf3e8] p-6 text-[#21382e]",
    children: [/*#__PURE__*/_jsx(Heading, {
      className: "mb-5 font-mono text-3xl font-bold tracking-tight",
      children: "Dividir la cuenta"
    }), /*#__PURE__*/_jsxs("label", {
      className: "block font-semibold",
      children: ["Importe (", currency, ")", /*#__PURE__*/_jsx("input", {
        type: "number",
        min: "0",
        step: 1 / unit,
        value: amount,
        onChange: function onChange(e) {
          return setAmount(e.target.value);
        },
        className: "mt-2 w-full rounded-lg border border-[#a3b6a7] bg-white p-3 text-2xl tabular-nums"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "my-4 flex items-center justify-between",
      children: [/*#__PURE__*/_jsx("span", {
        children: "Personas"
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex items-center gap-3",
        children: [/*#__PURE__*/_jsx("button", {
          type: "button",
          "aria-label": "Quitar persona",
          disabled: people === 1,
          onClick: function onClick() {
            return setPeople(people - 1);
          },
          className: "h-10 w-10 rounded-full border border-current disabled:opacity-30",
          children: "\u2212"
        }), /*#__PURE__*/_jsx("b", {
          children: people
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          "aria-label": "A\xF1adir persona",
          disabled: people === 50,
          onClick: function onClick() {
            return setPeople(people + 1);
          },
          className: "h-10 w-10 rounded-full border border-current disabled:opacity-30",
          children: "+"
        })]
      })]
    }), /*#__PURE__*/_jsxs("fieldset", {
      children: [/*#__PURE__*/_jsx("legend", {
        className: "mb-1",
        children: "Propina"
      }), /*#__PURE__*/_jsx("div", {
        className: "flex flex-wrap gap-2",
        children: [0, 10, 15, 20].map(function (p) {
          return /*#__PURE__*/_jsxs("button", {
            type: "button",
            "aria-pressed": tip === p,
            onClick: function onClick() {
              return setTip(p);
            },
            className: "rounded px-3 py-2 font-mono ".concat(tip === p ? "bg-[#21382e] text-white" : "bg-white"),
            children: [p, "%"]
          }, p);
        })
      })]
    }), /*#__PURE__*/_jsx("div", {
      "aria-live": "polite",
      className: "mt-5 border-t border-dashed border-current pt-4 font-mono",
      children: valid ? /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsxs("p", {
          className: "font-bold",
          children: ["Total \xB7 ", money.format(total / unit)]
        }), /*#__PURE__*/_jsxs("p", {
          children: [people - extra, " \xD7 ", money.format(each / unit)]
        }), extra > 0 && /*#__PURE__*/_jsxs("p", {
          children: [extra, " \xD7 ", money.format((each + 1) / unit)]
        })]
      }) : "Introduce un importe válido."
    })]
  });
}