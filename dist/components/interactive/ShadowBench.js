"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["headingAs", "color", "onChange", "labels", "theme"];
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

/** @param {import("../../lib/appearance").Appearance<"heading"|"stage"|"preview"|"controls"|"control"|"slider"|"value"|"codeLabel"|"code"> & {labels?: Partial<Record<"heading"|"preview"|"horizontal"|"vertical"|"blur"|"code",string>>, headingAs?: "h2"|"h3"|"h4", color?:string, onChange?:(shadow:string)=>void}} props */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function ShadowBench(_ref) {
  var _labels$heading, _labels$preview, _labels$horizontal, _labels$vertical, _labels$blur, _labels$code;
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? "#454077" : _ref$color,
    _onChange = _ref.onChange,
    _ref$labels = _ref.labels,
    labels = _ref$labels === void 0 ? {} : _ref$labels,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? {} : _ref$theme,
    appearanceProps = _objectWithoutProperties(_ref, _excluded);
  var part = appearance(_objectSpread({
    theme: theme
  }, appearanceProps));
  var _useState = useState([12, 16, 24]),
    _useState2 = _slicedToArray(_useState, 2),
    values = _useState2[0],
    setValues = _useState2[1];
  var shadow = function shadow(a) {
    return "".concat(a[0], "px ").concat(a[1], "px ").concat(a[2], "px ").concat(color);
  };
  return /*#__PURE__*/_jsxs("section", _objectSpread(_objectSpread({
    "aria-label": "ShadowBench"
  }, part("root", "overflow-hidden rounded-3xl bg-[#e5e1fa] text-[#29234d]")), {}, {
    children: [/*#__PURE__*/_jsx(Heading, _objectSpread(_objectSpread({}, part("heading", "px-6 pt-5 text-2xl font-bold tracking-tight")), {}, {
      children: (_labels$heading = labels.heading) !== null && _labels$heading !== void 0 ? _labels$heading : "Editor de sombras"
    })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("stage", "grid h-44 place-items-center overflow-hidden", {
      backgroundImage: "radial-gradient(#87819b 1px, transparent 1px)",
      backgroundSize: "12px 12px"
    })), {}, {
      children: /*#__PURE__*/_jsx("div", _objectSpread({
        role: "img",
        "aria-label": (_labels$preview = labels.preview) !== null && _labels$preview !== void 0 ? _labels$preview : "Vista previa"
      }, part("preview", "h-20 w-28 rounded-2xl border border-white bg-[#faf9ff]", {
        boxShadow: shadow(values)
      })))
    })), /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("controls", "space-y-3 bg-[#f7f5ff] p-5")), {}, {
      children: [[(_labels$horizontal = labels.horizontal) !== null && _labels$horizontal !== void 0 ? _labels$horizontal : "Horizontal", (_labels$vertical = labels.vertical) !== null && _labels$vertical !== void 0 ? _labels$vertical : "Vertical", (_labels$blur = labels.blur) !== null && _labels$blur !== void 0 ? _labels$blur : "Desenfoque"].map(function (label, i) {
        return /*#__PURE__*/_jsxs("label", _objectSpread(_objectSpread({}, part("control", "grid grid-cols-[6rem_1fr_3rem] items-center gap-2 text-sm")), {}, {
          children: [label, /*#__PURE__*/_jsx("input", _objectSpread(_objectSpread({
            type: "range",
            min: i === 2 ? 0 : -40,
            max: i === 2 ? 60 : 40,
            value: values[i]
          }, part("slider", "w-full accent-violet-800", {
            accentColor: theme.primary
          })), {}, {
            onChange: function onChange(e) {
              var next = values.map(function (v, index) {
                return index === i ? Number(e.target.value) : v;
              });
              setValues(next);
              _onChange === null || _onChange === void 0 || _onChange(shadow(next));
            }
          })), /*#__PURE__*/_jsxs("span", _objectSpread(_objectSpread({}, part("value", "text-right")), {}, {
            children: [values[i], "px"]
          }))]
        }), label);
      }), /*#__PURE__*/_jsxs("label", _objectSpread(_objectSpread({}, part("codeLabel", "block text-sm font-semibold")), {}, {
        children: [(_labels$code = labels.code) !== null && _labels$code !== void 0 ? _labels$code : "CSS para copiar", /*#__PURE__*/_jsx("input", _objectSpread({
          readOnly: true,
          value: "box-shadow: ".concat(shadow(values), ";"),
          onFocus: function onFocus(e) {
            return e.target.select();
          }
        }, part("code", "mt-1 w-full rounded-md bg-[#29234d] p-3 font-mono text-xs text-white")))]
      }))]
    }))]
  }));
}