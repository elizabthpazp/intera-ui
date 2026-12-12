"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["headingAs", "initialAmount", "currency", "labels", "locale", "theme"];
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
import { appearance } from "../../lib/appearance";
import React, { useState } from "react";

/** @param {import("../../lib/appearance").Appearance<"heading"|"amountLabel"|"amount"|"people"|"peopleLabel"|"controls"|"decrease"|"count"|"increase"|"tips"|"tipLabel"|"choices"|"tip"|"summary"|"total"|"share"|"selectedTip"> & {labels?: Partial<Record<"heading"|"amount"|"people"|"decrease"|"increase"|"tip"|"total"|"error",string>>, locale?:string, headingAs?: "h2"|"h3"|"h4", initialAmount?:number, currency?:string}} props */
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export default function PennySplit(_ref) {
  var _labels$heading, _labels$amount, _labels$people, _labels$decrease, _labels$increase, _labels$tip, _labels$total, _labels$error;
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$initialAmount = _ref.initialAmount,
    initialAmount = _ref$initialAmount === void 0 ? 43.5 : _ref$initialAmount,
    _ref$currency = _ref.currency,
    currency = _ref$currency === void 0 ? "EUR" : _ref$currency,
    _ref$labels = _ref.labels,
    labels = _ref$labels === void 0 ? {} : _ref$labels,
    _ref$locale = _ref.locale,
    locale = _ref$locale === void 0 ? "es-ES" : _ref$locale,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? {} : _ref$theme,
    appearanceProps = _objectWithoutProperties(_ref, _excluded);
  var part = appearance(_objectSpread({
    theme: theme
  }, appearanceProps));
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
  var money = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency
  });
  var unit = Math.pow(10, money.resolvedOptions().maximumFractionDigits);
  var base = Math.round(Number(amount) * unit);
  var total = base + Math.round(base * tip / 100);
  var valid = amount.trim() !== "" && Number(amount) >= 0 && Number.isSafeInteger(total);
  var each = Math.floor(total / people),
    extra = total % people;
  return /*#__PURE__*/_jsxs("section", _objectSpread(_objectSpread({
    "aria-label": "PennySplit"
  }, part("root", "mx-auto max-w-lg rounded-t-2xl border-b-4 border-dashed border-[#abbaa9] bg-[#edf3e8] p-6 text-[#21382e]")), {}, {
    children: [/*#__PURE__*/_jsx(Heading, _objectSpread(_objectSpread({}, part("heading", "mb-5 font-mono text-3xl font-bold tracking-tight")), {}, {
      children: (_labels$heading = labels.heading) !== null && _labels$heading !== void 0 ? _labels$heading : "Dividir la cuenta"
    })), /*#__PURE__*/_jsxs("label", _objectSpread(_objectSpread({}, part("amountLabel", "block font-semibold")), {}, {
      children: [(_labels$amount = labels.amount) !== null && _labels$amount !== void 0 ? _labels$amount : "Importe", " (", currency, ")", /*#__PURE__*/_jsx("input", _objectSpread({
        type: "number",
        min: "0",
        step: 1 / unit,
        value: amount,
        onChange: function onChange(e) {
          return setAmount(e.target.value);
        }
      }, part("amount", "mt-2 w-full rounded-lg border border-[#a3b6a7] bg-white p-3 text-2xl tabular-nums")))]
    })), /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("people", "my-4 flex items-center justify-between")), {}, {
      children: [/*#__PURE__*/_jsx("span", _objectSpread(_objectSpread({}, part("peopleLabel")), {}, {
        children: (_labels$people = labels.people) !== null && _labels$people !== void 0 ? _labels$people : "Personas"
      })), /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("controls", "flex items-center gap-3")), {}, {
        children: [/*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
          type: "button",
          "aria-label": (_labels$decrease = labels.decrease) !== null && _labels$decrease !== void 0 ? _labels$decrease : "Quitar persona",
          disabled: people === 1,
          onClick: function onClick() {
            return setPeople(people - 1);
          }
        }, part("decrease", "h-10 w-10 rounded-full border border-current disabled:opacity-30")), {}, {
          children: "\u2212"
        })), /*#__PURE__*/_jsx("b", _objectSpread(_objectSpread({}, part("count")), {}, {
          children: people
        })), /*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
          type: "button",
          "aria-label": (_labels$increase = labels.increase) !== null && _labels$increase !== void 0 ? _labels$increase : "Añadir persona",
          disabled: people === 50,
          onClick: function onClick() {
            return setPeople(people + 1);
          }
        }, part("increase", "h-10 w-10 rounded-full border border-current disabled:opacity-30")), {}, {
          children: "+"
        }))]
      }))]
    })), /*#__PURE__*/_jsxs("fieldset", _objectSpread(_objectSpread({}, part("tips")), {}, {
      children: [/*#__PURE__*/_jsx("legend", _objectSpread(_objectSpread({}, part("tipLabel", "mb-1")), {}, {
        children: (_labels$tip = labels.tip) !== null && _labels$tip !== void 0 ? _labels$tip : "Propina"
      })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("choices", "flex flex-wrap gap-2")), {}, {
        children: [0, 10, 15, 20].map(function (p) {
          return /*#__PURE__*/_jsxs("button", _objectSpread(_objectSpread({
            type: "button",
            "aria-pressed": tip === p,
            onClick: function onClick() {
              return setTip(p);
            }
          }, part("tip", "rounded px-3 py-2 font-mono ".concat(tip === p ? "bg-[#21382e] text-white" : "bg-white"), tip === p ? {
            backgroundColor: theme.primary
          } : undefined, tip === p ? "selectedTip" : undefined)), {}, {
            children: [p, "%"]
          }), p);
        })
      }))]
    })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({
      "aria-live": "polite"
    }, part("summary", "mt-5 border-t border-dashed border-current pt-4 font-mono")), {}, {
      children: valid ? /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsxs("p", _objectSpread(_objectSpread({}, part("total", "font-bold")), {}, {
          children: [(_labels$total = labels.total) !== null && _labels$total !== void 0 ? _labels$total : "Total", " \xB7 ", money.format(total / unit)]
        })), /*#__PURE__*/_jsxs("p", _objectSpread(_objectSpread({}, part("share")), {}, {
          children: [people - extra, " \xD7 ", money.format(each / unit)]
        })), extra > 0 && /*#__PURE__*/_jsxs("p", _objectSpread(_objectSpread({}, part("share")), {}, {
          children: [extra, " \xD7 ", money.format((each + 1) / unit)]
        }))]
      }) : (_labels$error = labels.error) !== null && _labels$error !== void 0 ? _labels$error : "Introduce un importe válido."
    }))]
  }));
}