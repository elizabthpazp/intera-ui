"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["headingAs", "zones", "initialDate", "labels", "locale", "theme"];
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
import React, { useEffect, useState } from "react";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var cities = [["Madrid", "Europe/Madrid"], ["Ciudad de México", "America/Mexico_City"], ["Tokio", "Asia/Tokyo"]];

/** @param {import("../../lib/appearance").Appearance<"heading"|"controls"|"label"|"input"|"results"|"error"|"row"|"city"|"indicator"|"details"|"time"|"date"|"day"|"night"> & {labels?: Partial<Record<"heading"|"date"|"time"|"error",string>>, locale?:string, headingAs?: "h2"|"h3"|"h4", zones?:string[][], initialDate?:string}} props */
export default function MeridianBoard(_ref) {
  var _labels$heading, _labels$date, _labels$time, _labels$error;
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$zones = _ref.zones,
    zones = _ref$zones === void 0 ? cities : _ref$zones,
    initialDate = _ref.initialDate,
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
  return /*#__PURE__*/_jsxs("section", _objectSpread(_objectSpread({
    "aria-label": "MeridianBoard"
  }, part("root", "rounded-3xl bg-[#172746] p-5 text-[#edf2ff] sm:p-7")), {}, {
    children: [/*#__PURE__*/_jsx(Heading, _objectSpread(_objectSpread({}, part("heading", "text-3xl font-serif")), {}, {
      children: (_labels$heading = labels.heading) !== null && _labels$heading !== void 0 ? _labels$heading : "Una hora, varias ciudades"
    })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("controls", "my-5 flex flex-wrap gap-3")), {}, {
      children: [[(_labels$date = labels.date) !== null && _labels$date !== void 0 ? _labels$date : "Fecha UTC", "date", date, setDate], [(_labels$time = labels.time) !== null && _labels$time !== void 0 ? _labels$time : "Hora UTC", "time", time, setTime]].map(function (_ref2) {
        var _ref3 = _slicedToArray(_ref2, 4),
          label = _ref3[0],
          type = _ref3[1],
          value = _ref3[2],
          set = _ref3[3];
        return /*#__PURE__*/_jsxs("label", _objectSpread(_objectSpread({}, part("label", "grid gap-1 text-xs")), {}, {
          children: [label, /*#__PURE__*/_jsx("input", _objectSpread({
            type: type,
            value: value,
            onChange: function onChange(e) {
              return set(e.target.value);
            }
          }, part("input", "rounded-lg bg-[#f1f5ff] px-3 py-2 text-base text-[#172746]")))]
        }), type);
      })
    })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("results")), {}, {
      "aria-live": "polite",
      children: Number.isNaN(instant.getTime()) ? /*#__PURE__*/_jsx("p", _objectSpread(_objectSpread({}, part("error")), {}, {
        children: (_labels$error = labels.error) !== null && _labels$error !== void 0 ? _labels$error : "Completa la fecha y la hora."
      })) : zones.map(function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          city = _ref5[0],
          timeZone = _ref5[1];
        var local = new Intl.DateTimeFormat(locale, {
          timeZone: timeZone,
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
          numberingSystem: "latn"
        }).format(instant);
        var day = Number(local.slice(0, 2)) >= 7 && Number(local.slice(0, 2)) < 19;
        return /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("row", "flex flex-wrap items-center justify-between gap-2 border-t border-white/25 py-3")), {}, {
          children: [/*#__PURE__*/_jsxs("span", _objectSpread(_objectSpread({}, part("city", "flex items-center gap-2")), {}, {
            children: [/*#__PURE__*/_jsx("span", _objectSpread({
              "aria-hidden": "true"
            }, part("indicator", "h-4 w-4 rounded-full ".concat(day ? "bg-amber-200" : "border border-blue-200 bg-[#526296]"), day ? {
              backgroundColor: theme.primary
            } : {
              backgroundColor: theme.track
            }, day ? "day" : "night"))), city]
          })), /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("details", "text-right")), {}, {
            children: [/*#__PURE__*/_jsx("b", _objectSpread(_objectSpread({}, part("time", "font-mono text-xl")), {}, {
              children: local
            })), /*#__PURE__*/_jsx("p", _objectSpread(_objectSpread({}, part("date", "text-xs text-blue-100")), {}, {
              children: new Intl.DateTimeFormat(locale, {
                timeZone: timeZone,
                weekday: "short",
                day: "numeric",
                month: "short"
              }).format(instant)
            }))]
          }))]
        }), timeZone + city);
      })
    }))]
  }));
}