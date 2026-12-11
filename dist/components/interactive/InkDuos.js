"use client";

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
import React, { useId, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * @typedef {{id:string, label:string, ink:string, overprint:string}} InkPair
 * @param {{options:InkPair[], value?:string, onChange?:(id:string)=>void, label?:string}} props
 */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function InkDuos(_ref) {
  var _options$find;
  var options = _ref.options,
    value = _ref.value,
    _onChange = _ref.onChange,
    _ref$label = _ref.label,
    label = _ref$label === void 0 ? "Dúo de tintas" : _ref$label;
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
  return /*#__PURE__*/_jsxs("fieldset", {
    className: "min-w-0",
    children: [/*#__PURE__*/_jsx("legend", {
      className: "mb-3 font-semibold",
      children: label
    }), /*#__PURE__*/_jsx("div", {
      className: "flex flex-wrap gap-2",
      children: options.map(function (option) {
        return /*#__PURE__*/_jsxs("label", {
          className: "flex cursor-pointer flex-col gap-2",
          children: [/*#__PURE__*/_jsx("input", {
            className: "peer sr-only",
            type: "radio",
            name: name,
            checked: option.id === current.id,
            value: option.id,
            onChange: function onChange() {
              setSelected(option.id);
              _onChange === null || _onChange === void 0 || _onChange(option.id);
            }
          }), /*#__PURE__*/_jsx("span", {
            "aria-hidden": "true",
            className: "relative block h-10 w-[4.5rem] rounded-md border border-black/15 peer-checked:ring-2 peer-checked:ring-current peer-checked:ring-offset-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4",
            style: {
              background: "linear-gradient(115deg, ".concat(option.ink, " 50%, ").concat(option.overprint, " 50%)")
            },
            children: option.id === current.id && /*#__PURE__*/_jsx(Check, {
              size: 16,
              className: "absolute left-1.5 top-1.5 rounded-full bg-white p-0.5 text-black"
            })
          }), /*#__PURE__*/_jsx("span", {
            className: "text-xs",
            children: option.label
          })]
        }, option.id);
      })
    }), /*#__PURE__*/_jsxs("div", {
      className: "mt-4 flex flex-wrap items-center justify-between gap-2",
      children: [/*#__PURE__*/_jsxs("span", {
        className: "font-mono text-xs",
        children: [current.ink, " / ", current.overprint]
      }), /*#__PURE__*/_jsxs("button", {
        type: "button",
        onClick: copyColors,
        className: "inline-flex min-h-9 items-center gap-2 rounded-md border border-current px-3 text-xs font-semibold focus-visible:outline-offset-2",
        children: [status === "copied" ? /*#__PURE__*/_jsx(Check, {
          size: 14
        }) : /*#__PURE__*/_jsx(Copy, {
          size: 14
        }), /*#__PURE__*/_jsx("span", {
          "aria-live": "polite",
          children: status === "copied" ? "CSS copiado" : "Copiar CSS"
        })]
      })]
    }), status === "manual" && /*#__PURE__*/_jsxs("label", {
      className: "mt-2 block text-sm",
      children: ["Selecciona y copia las variables", /*#__PURE__*/_jsx("textarea", {
        readOnly: true,
        rows: 2,
        value: css,
        onFocus: function onFocus(e) {
          return e.target.select();
        },
        className: "mt-1 w-full rounded border p-2 font-mono text-xs text-black"
      })]
    })]
  });
}