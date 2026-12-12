"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["headingAs", "rows", "seatsPerRow", "occupied", "onConfirm", "labels", "icons", "theme"];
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
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
import { appearance } from "../../lib/appearance";
import React, { useState } from "react";
import { Armchair } from "lucide-react";

/** @param {import("../../lib/appearance").Appearance<"heading"|"stage"|"map"|"row"|"rowLabel"|"seat"|"legend"|"summary"|"confirmButton"|"occupiedSeat"|"selectedSeat"|"availableSeat"|"confirmed"> & {labels?: Partial<Record<"heading"|"stage"|"occupied"|"confirmed"|"selection"|"empty"|"confirm",string>>, icons?: Partial<Record<"Armchair",React.ElementType>>, headingAs?: "h2"|"h3"|"h4", rows?:string[], seatsPerRow?:number, occupied?:string[], onConfirm?:(seats:string[])=>void}} props */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function SeatAtlas(_ref) {
  var _icons$Armchair, _labels$heading, _labels$stage, _labels$occupied, _labels$confirmed, _labels$selection, _labels$empty, _labels$confirm;
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$rows = _ref.rows,
    rows = _ref$rows === void 0 ? ["A", "B", "C", "D"] : _ref$rows,
    _ref$seatsPerRow = _ref.seatsPerRow,
    seatsPerRow = _ref$seatsPerRow === void 0 ? 6 : _ref$seatsPerRow,
    _ref$occupied = _ref.occupied,
    occupied = _ref$occupied === void 0 ? ["A2", "B4", "D1"] : _ref$occupied,
    onConfirm = _ref.onConfirm,
    _ref$labels = _ref.labels,
    labels = _ref$labels === void 0 ? {} : _ref$labels,
    _ref$icons = _ref.icons,
    icons = _ref$icons === void 0 ? {} : _ref$icons,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? {} : _ref$theme,
    appearanceProps = _objectWithoutProperties(_ref, _excluded);
  var ArmchairIcon = (_icons$Armchair = icons.Armchair) !== null && _icons$Armchair !== void 0 ? _icons$Armchair : Armchair;
  var part = appearance(_objectSpread({
    theme: theme
  }, appearanceProps));
  var _useState = useState([]),
    _useState2 = _slicedToArray(_useState, 2),
    selection = _useState2[0],
    setSelection = _useState2[1];
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    confirmed = _useState4[0],
    setConfirmed = _useState4[1];
  var columns = Array.from({
    length: seatsPerRow
  }, function (_, i) {
    return i + 1;
  });
  var active = selection.filter(function (id) {
    return !occupied.includes(id) && rows.some(function (row) {
      return columns.some(function (n) {
        return row + n === id;
      });
    });
  });
  function toggle(id) {
    setSelection(active.includes(id) ? active.filter(function (s) {
      return s !== id;
    }) : [].concat(_toConsumableArray(active), [id]));
    setConfirmed(false);
  }
  return /*#__PURE__*/_jsxs("section", _objectSpread(_objectSpread({
    "aria-label": "SeatAtlas"
  }, part("root", "rounded-3xl bg-[#30223d] p-5 text-[#fff4df] sm:p-8")), {}, {
    children: [/*#__PURE__*/_jsx(Heading, _objectSpread(_objectSpread({}, part("heading", "text-3xl font-serif")), {}, {
      children: (_labels$heading = labels.heading) !== null && _labels$heading !== void 0 ? _labels$heading : "Elige tus butacas"
    })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("stage", "mx-auto my-5 max-w-sm rounded-t-[50%] border-t-4 border-amber-200 py-2 text-center text-xs", {
      borderColor: theme.primary
    })), {}, {
      children: (_labels$stage = labels.stage) !== null && _labels$stage !== void 0 ? _labels$stage : "Escenario"
    })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("map", "overflow-x-auto pb-2")), {}, {
      children: rows.map(function (row) {
        return /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("row", "mx-auto mb-2 flex w-max items-center gap-1")), {}, {
          children: [/*#__PURE__*/_jsx("span", _objectSpread(_objectSpread({}, part("rowLabel", "w-4 text-xs")), {}, {
            children: row
          })), columns.map(function (n) {
            var id = row + n,
              taken = occupied.includes(id);
            return /*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
              type: "button",
              disabled: taken,
              "aria-label": id,
              "aria-pressed": active.includes(id),
              onClick: function onClick() {
                return toggle(id);
              }
            }, part("seat", "grid h-9 w-8 place-items-center rounded-t-lg rounded-b-sm border motion-safe:transition-colors disabled:opacity-35 sm:w-10 ".concat(active.includes(id) ? "bg-amber-200 text-black" : "border-white/40"), active.includes(id) ? {
              backgroundColor: theme.primary
            } : undefined, taken ? "occupiedSeat" : active.includes(id) ? "selectedSeat" : "availableSeat")), {}, {
              children: taken ? "×" : /*#__PURE__*/_jsx(ArmchairIcon, {
                "aria-hidden": "true",
                size: 17
              })
            }), id);
          })]
        }), row);
      })
    })), /*#__PURE__*/_jsx("p", _objectSpread(_objectSpread({}, part("legend", "mt-3 text-xs")), {}, {
      children: (_labels$occupied = labels.occupied) !== null && _labels$occupied !== void 0 ? _labels$occupied : "× Ocupada"
    })), /*#__PURE__*/_jsxs("p", _objectSpread(_objectSpread({
      "aria-live": "polite"
    }, part("summary", "my-3 font-semibold")), {}, {
      children: [confirmed ? (_labels$confirmed = labels.confirmed) !== null && _labels$confirmed !== void 0 ? _labels$confirmed : "Selección confirmada" : (_labels$selection = labels.selection) !== null && _labels$selection !== void 0 ? _labels$selection : "Tu selección", " ", "\xB7 ", active.join(", ") || ((_labels$empty = labels.empty) !== null && _labels$empty !== void 0 ? _labels$empty : "Sin butacas")]
    })), /*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
      type: "button"
    }, part("confirmButton", "rounded-lg bg-amber-200 px-4 py-2 font-semibold text-black disabled:opacity-40", {
      backgroundColor: theme.primary
    }, confirmed ? "confirmed" : undefined)), {}, {
      disabled: !active.length || confirmed,
      onClick: function onClick() {
        setConfirmed(true);
        onConfirm === null || onConfirm === void 0 || onConfirm(active);
      },
      children: (_labels$confirm = labels.confirm) !== null && _labels$confirm !== void 0 ? _labels$confirm : "Confirmar selección"
    }))]
  }));
}