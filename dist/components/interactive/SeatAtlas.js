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
import { Armchair } from "lucide-react";

/** @param {{headingAs?: "h2"|"h3"|"h4", rows?:string[], seatsPerRow?:number, occupied?:string[], onConfirm?:(seats:string[])=>void}} props */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function SeatAtlas(_ref) {
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$rows = _ref.rows,
    rows = _ref$rows === void 0 ? ["A", "B", "C", "D"] : _ref$rows,
    _ref$seatsPerRow = _ref.seatsPerRow,
    seatsPerRow = _ref$seatsPerRow === void 0 ? 6 : _ref$seatsPerRow,
    _ref$occupied = _ref.occupied,
    occupied = _ref$occupied === void 0 ? ["A2", "B4", "D1"] : _ref$occupied,
    onConfirm = _ref.onConfirm;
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
  return /*#__PURE__*/_jsxs("section", {
    "aria-label": "SeatAtlas",
    className: "rounded-3xl bg-[#30223d] p-5 text-[#fff4df] sm:p-8",
    children: [/*#__PURE__*/_jsx(Heading, {
      className: "text-3xl font-serif",
      children: "Elige tus butacas"
    }), /*#__PURE__*/_jsx("div", {
      className: "mx-auto my-5 max-w-sm rounded-t-[50%] border-t-4 border-amber-200 py-2 text-center text-xs",
      children: "Escenario"
    }), /*#__PURE__*/_jsx("div", {
      className: "overflow-x-auto pb-2",
      children: rows.map(function (row) {
        return /*#__PURE__*/_jsxs("div", {
          className: "mx-auto mb-2 flex w-max items-center gap-1",
          children: [/*#__PURE__*/_jsx("span", {
            className: "w-4 text-xs",
            children: row
          }), columns.map(function (n) {
            var id = row + n,
              taken = occupied.includes(id);
            return /*#__PURE__*/_jsx("button", {
              type: "button",
              disabled: taken,
              "aria-label": id,
              "aria-pressed": active.includes(id),
              onClick: function onClick() {
                return toggle(id);
              },
              className: "grid h-9 w-8 place-items-center rounded-t-lg rounded-b-sm border motion-safe:transition-colors disabled:opacity-35 sm:w-10 ".concat(active.includes(id) ? "bg-amber-200 text-black" : "border-white/40"),
              children: taken ? "×" : /*#__PURE__*/_jsx(Armchair, {
                "aria-hidden": "true",
                size: 17
              })
            }, id);
          })]
        }, row);
      })
    }), /*#__PURE__*/_jsx("p", {
      className: "mt-3 text-xs",
      children: "\xD7 Ocupada"
    }), /*#__PURE__*/_jsxs("p", {
      "aria-live": "polite",
      className: "my-3 font-semibold",
      children: [confirmed ? "Selección confirmada" : "Tu selección", " \xB7", " ", active.join(", ") || "Sin butacas"]
    }), /*#__PURE__*/_jsx("button", {
      type: "button",
      className: "rounded-lg bg-amber-200 px-4 py-2 font-semibold text-black disabled:opacity-40",
      disabled: !active.length || confirmed,
      onClick: function onClick() {
        setConfirmed(true);
        onConfirm === null || onConfirm === void 0 || onConfirm(active);
      },
      children: "Confirmar selecci\xF3n"
    })]
  });
}