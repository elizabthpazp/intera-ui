"use client";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useEffect, useState } from "react";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var cities = [["Madrid", "Europe/Madrid"], ["Ciudad de México", "America/Mexico_City"], ["Tokio", "Asia/Tokyo"]];

/** @param {{headingAs?: "h2"|"h3"|"h4", zones?:string[][], initialDate?:string}} props */
export default function MeridianBoard(_ref) {
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$zones = _ref.zones,
    zones = _ref$zones === void 0 ? cities : _ref$zones,
    initialDate = _ref.initialDate;
  var _useState = useState(initialDate !== null && initialDate !== void 0 ? initialDate : ""),
    _useState2 = _slicedToArray(_useState, 2),
    date = _useState2[0],
    setDate = _useState2[1];
  useEffect(function () {
    if (initialDate === undefined) setDate(new Date().toISOString().slice(0, 10));
  }, [initialDate]);
  var _useState3 = useState("16:00"),
    _useState4 = _slicedToArray(_useState3, 2),
    time = _useState4[0],
    setTime = _useState4[1];
  var instant = new Date("".concat(date, "T").concat(time, ":00Z"));
  return /*#__PURE__*/_jsxs("section", {
    "aria-label": "MeridianBoard",
    className: "rounded-3xl bg-[#172746] p-5 text-[#edf2ff] sm:p-7",
    children: [/*#__PURE__*/_jsx(Heading, {
      className: "text-3xl font-serif",
      children: "Una hora, varias ciudades"
    }), /*#__PURE__*/_jsx("div", {
      className: "my-5 flex flex-wrap gap-3",
      children: [["Fecha UTC", "date", date, setDate], ["Hora UTC", "time", time, setTime]].map(function (_ref2) {
        var _ref3 = _slicedToArray(_ref2, 4),
          label = _ref3[0],
          type = _ref3[1],
          value = _ref3[2],
          set = _ref3[3];
        return /*#__PURE__*/_jsxs("label", {
          className: "grid gap-1 text-xs",
          children: [label, /*#__PURE__*/_jsx("input", {
            type: type,
            value: value,
            onChange: function onChange(e) {
              return set(e.target.value);
            },
            className: "rounded-lg bg-[#f1f5ff] px-3 py-2 text-base text-[#172746]"
          })]
        }, type);
      })
    }), /*#__PURE__*/_jsx("div", {
      "aria-live": "polite",
      children: Number.isNaN(instant.getTime()) ? /*#__PURE__*/_jsx("p", {
        children: "Completa la fecha y la hora."
      }) : zones.map(function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          city = _ref5[0],
          timeZone = _ref5[1];
        var local = new Intl.DateTimeFormat("es-ES", {
          timeZone: timeZone,
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23"
        }).format(instant);
        var day = Number(local.slice(0, 2)) >= 7 && Number(local.slice(0, 2)) < 19;
        return /*#__PURE__*/_jsxs("div", {
          className: "flex flex-wrap items-center justify-between gap-2 border-t border-white/25 py-3",
          children: [/*#__PURE__*/_jsxs("span", {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/_jsx("span", {
              "aria-hidden": "true",
              className: "h-4 w-4 rounded-full ".concat(day ? "bg-amber-200" : "border border-blue-200 bg-[#526296]")
            }), city]
          }), /*#__PURE__*/_jsxs("div", {
            className: "text-right",
            children: [/*#__PURE__*/_jsx("b", {
              className: "font-mono text-xl",
              children: local
            }), /*#__PURE__*/_jsx("p", {
              className: "text-xs text-blue-100",
              children: new Intl.DateTimeFormat("es-ES", {
                timeZone: timeZone,
                weekday: "short",
                day: "numeric",
                month: "short"
              }).format(instant)
            })]
          })]
        }, timeZone + city);
      })
    })]
  });
}