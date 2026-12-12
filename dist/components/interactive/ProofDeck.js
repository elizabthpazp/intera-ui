"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["items", "value", "onChange", "onShortlistChange", "label", "labels", "icons", "theme"];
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
import { ArrowLeft, ArrowRight, Bookmark } from "lucide-react";

/**
 * @typedef {{id:string, label:string, preview:React.ReactNode}} Proof
 * @param {import("../../lib/appearance").Appearance<"header"|"heading"|"count"|"stack"|"backSheet"|"middleSheet"|"preview"|"favoriteButton"|"favorites"|"favoritesLabel"|"favorite"|"controls"|"previousButton"|"caption"|"nextButton"|"saved"> & {labels?: Partial<Record<"previous"|"next"|"favorites"|"bookmark",string>>, icons?: Partial<Record<"Bookmark"|"ArrowLeft"|"ArrowRight",React.ElementType>>, items:Proof[], value?:string, onChange?:(id:string)=>void, onShortlistChange?:(ids:string[])=>void, label?:string}} props
 */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function ProofDeck(_ref) {
  var _icons$Bookmark, _icons$ArrowLeft, _icons$ArrowRight, _labels$bookmark, _labels$favorites, _labels$previous, _labels$next;
  var items = _ref.items,
    value = _ref.value,
    onChange = _ref.onChange,
    onShortlistChange = _ref.onShortlistChange,
    _ref$label = _ref.label,
    label = _ref$label === void 0 ? "Matriz" : _ref$label,
    _ref$labels = _ref.labels,
    labels = _ref$labels === void 0 ? {} : _ref$labels,
    _ref$icons = _ref.icons,
    icons = _ref$icons === void 0 ? {} : _ref$icons,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? {} : _ref$theme,
    appearanceProps = _objectWithoutProperties(_ref, _excluded);
  var BookmarkIcon = (_icons$Bookmark = icons.Bookmark) !== null && _icons$Bookmark !== void 0 ? _icons$Bookmark : Bookmark;
  var ArrowLeftIcon = (_icons$ArrowLeft = icons.ArrowLeft) !== null && _icons$ArrowLeft !== void 0 ? _icons$ArrowLeft : ArrowLeft;
  var ArrowRightIcon = (_icons$ArrowRight = icons.ArrowRight) !== null && _icons$ArrowRight !== void 0 ? _icons$ArrowRight : ArrowRight;
  var part = appearance(_objectSpread({
    theme: theme
  }, appearanceProps));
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
  return /*#__PURE__*/_jsxs("section", _objectSpread(_objectSpread({}, part("root")), {}, {
    "aria-label": label,
    children: [/*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("header", "mb-4 flex items-baseline justify-between gap-2")), {}, {
      children: [/*#__PURE__*/_jsx("h3", _objectSpread(_objectSpread({}, part("heading", "font-semibold")), {}, {
        children: label
      })), /*#__PURE__*/_jsxs("span", _objectSpread(_objectSpread({}, part("count", "font-mono text-xs tabular-nums")), {}, {
        children: [String(index + 1).padStart(2, "0"), " /", " ", String(items.length).padStart(2, "0")]
      }))]
    })), /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("stack", "relative isolate mx-auto px-4 py-2")), {}, {
      children: [/*#__PURE__*/_jsx("div", _objectSpread({
        "aria-hidden": "true"
      }, part("backSheet", "absolute inset-x-5 inset-y-2 -z-10 -rotate-3 rounded-md bg-[#bab7a3]"))), /*#__PURE__*/_jsx("div", _objectSpread({
        "aria-hidden": "true"
      }, part("middleSheet", "absolute inset-x-5 inset-y-2 -z-10 rotate-2 rounded-md bg-[#dedbc6]"))), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("preview", "relative overflow-hidden rounded-md border border-black/15 bg-[#f6f2dd] shadow-sm motion-safe:animate-fadeIn")), {}, {
        children: current.preview
      }), current.id), /*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
        type: "button",
        "aria-label": labels.bookmark ? "".concat(labels.bookmark, " \xB7 ").concat(current.label) : "Marcar ".concat(current.label, " como favorita"),
        "aria-pressed": isSaved,
        title: (_labels$bookmark = labels.bookmark) !== null && _labels$bookmark !== void 0 ? _labels$bookmark : "Marcar como favorita",
        onClick: toggleSaved
      }, part("favoriteButton", "absolute right-5 top-3 grid h-9 w-9 place-items-center rounded-full text-[#413d37] hover:bg-black/10 focus-visible:outline-offset-2", {
        color: theme.primary
      }, isSaved ? "saved" : undefined)), {}, {
        children: /*#__PURE__*/_jsx(BookmarkIcon, {
          size: 17,
          fill: isSaved ? "currentColor" : "none"
        })
      }))]
    })), saved.length > 0 && /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("favorites", "mt-3 flex flex-wrap items-center gap-2 text-xs")), {}, {
      children: [/*#__PURE__*/_jsx("span", _objectSpread(_objectSpread({}, part("favoritesLabel")), {}, {
        children: (_labels$favorites = labels.favorites) !== null && _labels$favorites !== void 0 ? _labels$favorites : "Favoritas"
      })), saved.map(function (item) {
        return /*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
          type: "button",
          onClick: function onClick() {
            return choose(item.id);
          }
        }, part("favorite", "rounded-full border border-current px-2.5 py-1.5 focus-visible:outline-offset-2")), {}, {
          children: item.label
        }), item.id);
      })]
    })), /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("controls", "mt-3 flex items-center justify-between gap-3")), {}, {
      children: [/*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
        type: "button",
        "aria-label": (_labels$previous = labels.previous) !== null && _labels$previous !== void 0 ? _labels$previous : "Matriz anterior"
      }, part("previousButton", arrowClass)), {}, {
        disabled: items.length < 2,
        onClick: function onClick() {
          return step(-1);
        },
        children: /*#__PURE__*/_jsx(ArrowLeftIcon, {
          size: 17
        })
      })), /*#__PURE__*/_jsx("span", _objectSpread(_objectSpread({
        "aria-live": "polite",
        "aria-atomic": "true"
      }, part("caption", "text-sm font-semibold")), {}, {
        children: current.label
      })), /*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
        type: "button",
        "aria-label": (_labels$next = labels.next) !== null && _labels$next !== void 0 ? _labels$next : "Matriz siguiente"
      }, part("nextButton", arrowClass)), {}, {
        disabled: items.length < 2,
        onClick: function onClick() {
          return step(1);
        },
        children: /*#__PURE__*/_jsx(ArrowRightIcon, {
          size: 17
        })
      }))]
    }))]
  }));
}