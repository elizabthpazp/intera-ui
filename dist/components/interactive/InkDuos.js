"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["options", "value", "onChange", "label", "labels", "icons", "theme"];
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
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
import React, { useId, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * @typedef {{id:string, label:string, ink:string, overprint:string}} InkPair
 * @param {import("../../lib/appearance").Appearance<"heading"|"options"|"option"|"input"|"swatch"|"name"|"footer"|"colors"|"copyButton"|"copyLabel"|"manual"|"code"|"selectedSwatch"> & {labels?: Partial<Record<"copy"|"copied"|"manual",string>>, icons?: Partial<Record<"Check"|"Copy",React.ElementType>>, options:InkPair[], value?:string, onChange?:(id:string)=>void, label?:string}} props
 */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function InkDuos(_ref) {
  var _icons$Check, _icons$Copy, _options$find, _labels$copied, _labels$copy, _labels$manual;
  var options = _ref.options,
    value = _ref.value,
    _onChange = _ref.onChange,
    _ref$label = _ref.label,
    label = _ref$label === void 0 ? "Dúo de tintas" : _ref$label,
    _ref$labels = _ref.labels,
    labels = _ref$labels === void 0 ? {} : _ref$labels,
    _ref$icons = _ref.icons,
    icons = _ref$icons === void 0 ? {} : _ref$icons,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? {} : _ref$theme,
    appearanceProps = _objectWithoutProperties(_ref, _excluded);
  var CheckIcon = (_icons$Check = icons.Check) !== null && _icons$Check !== void 0 ? _icons$Check : Check;
  var CopyIcon = (_icons$Copy = icons.Copy) !== null && _icons$Copy !== void 0 ? _icons$Copy : Copy;
  var part = appearance(_objectSpread({
    theme: theme
  }, appearanceProps));
  var name = useId();
  var _useState = useState(),
    _useState2 = _slicedToArray(_useState, 2),
    selected = _useState2[0],
    setSelected = _useState2[1];
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    copyResult = _useState4[0],
    setCopyResult = _useState4[1];
  var current = (_options$find = options.find(function (option) {
    return option.id === (value !== null && value !== void 0 ? value : selected);
  })) !== null && _options$find !== void 0 ? _options$find : options[0];
  if (!current) return null;
  var css = "--intera-ink: ".concat(current.ink, ";\n--intera-overprint: ").concat(current.overprint, ";");
  var status = (copyResult === null || copyResult === void 0 ? void 0 : copyResult.css) === css ? copyResult.status : null;
  function copyColors() {
    return _copyColors.apply(this, arguments);
  }
  function _copyColors() {
    _copyColors = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return navigator.clipboard.writeText(css);
          case 1:
            setCopyResult({
              css: css,
              status: "copied"
            });
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            setCopyResult({
              css: css,
              status: "manual"
            });
          case 3:
            return _context.a(2);
        }
      }, _callee, null, [[0, 2]]);
    }));
    return _copyColors.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("fieldset", _objectSpread(_objectSpread({}, part("root", "min-w-0")), {}, {
    children: [/*#__PURE__*/_jsx("legend", _objectSpread(_objectSpread({}, part("heading", "mb-3 font-semibold")), {}, {
      children: label
    })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("options", "flex flex-wrap gap-2")), {}, {
      children: options.map(function (option) {
        return /*#__PURE__*/_jsxs("label", _objectSpread(_objectSpread({}, part("option", "flex cursor-pointer flex-col gap-2")), {}, {
          children: [/*#__PURE__*/_jsx("input", _objectSpread(_objectSpread({}, part("input", "peer sr-only")), {}, {
            type: "radio",
            name: name,
            checked: option.id === current.id,
            value: option.id,
            onChange: function onChange() {
              setSelected(option.id);
              _onChange === null || _onChange === void 0 || _onChange(option.id);
            }
          })), /*#__PURE__*/_jsx("span", _objectSpread(_objectSpread({
            "aria-hidden": "true"
          }, part("swatch", "relative block h-10 w-[4.5rem] rounded-md border border-black/15 peer-checked:ring-2 peer-checked:ring-current peer-checked:ring-offset-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4", {
            background: "linear-gradient(115deg, ".concat(option.ink, " 50%, ").concat(option.overprint, " 50%)"),
            color: theme.primary
          }, current.id === option.id ? "selectedSwatch" : undefined)), {}, {
            children: option.id === current.id && /*#__PURE__*/_jsx(CheckIcon, {
              size: 16,
              className: "absolute left-1.5 top-1.5 rounded-full bg-white p-0.5 text-black"
            })
          })), /*#__PURE__*/_jsx("span", _objectSpread(_objectSpread({}, part("name", "text-xs")), {}, {
            children: option.label
          }))]
        }), option.id);
      })
    })), /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("footer", "mt-4 flex flex-wrap items-center justify-between gap-2")), {}, {
      children: [/*#__PURE__*/_jsxs("span", _objectSpread(_objectSpread({}, part("colors", "font-mono text-xs")), {}, {
        children: [current.ink, " / ", current.overprint]
      })), /*#__PURE__*/_jsxs("button", _objectSpread(_objectSpread({
        type: "button",
        onClick: copyColors
      }, part("copyButton", "inline-flex min-h-9 items-center gap-2 rounded-md border border-current px-3 text-xs font-semibold focus-visible:outline-offset-2", {
        color: theme.primary
      })), {}, {
        children: [status === "copied" ? /*#__PURE__*/_jsx(CheckIcon, {
          size: 14
        }) : /*#__PURE__*/_jsx(CopyIcon, {
          size: 14
        }), /*#__PURE__*/_jsx("span", _objectSpread(_objectSpread({}, part("copyLabel")), {}, {
          "aria-live": "polite",
          children: status === "copied" ? (_labels$copied = labels.copied) !== null && _labels$copied !== void 0 ? _labels$copied : "CSS copiado" : (_labels$copy = labels.copy) !== null && _labels$copy !== void 0 ? _labels$copy : "Copiar CSS"
        }))]
      }))]
    })), status === "manual" && /*#__PURE__*/_jsxs("label", _objectSpread(_objectSpread({}, part("manual", "mt-2 block text-sm")), {}, {
      children: [(_labels$manual = labels.manual) !== null && _labels$manual !== void 0 ? _labels$manual : "Selecciona y copia las variables", /*#__PURE__*/_jsx("textarea", _objectSpread({
        readOnly: true,
        rows: 2,
        value: css,
        onFocus: function onFocus(e) {
          return e.target.select();
        }
      }, part("code", "mt-1 w-full rounded border p-2 font-mono text-xs text-black")))]
    }))]
  }));
}