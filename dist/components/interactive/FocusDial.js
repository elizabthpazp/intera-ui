"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["headingAs", "minutes", "onComplete", "labels", "theme"];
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
import React, { useEffect, useRef, useState } from "react";

/** @param {import("../../lib/appearance").Appearance<"heading"|"ring"|"timer"|"status"|"controls"|"toggleButton"|"resetButton"|"running"> & {labels?: Partial<Record<"heading"|"complete"|"running"|"ready"|"paused"|"pause"|"start"|"resume"|"reset",string>>, headingAs?: "h2"|"h3"|"h4", minutes?:number, onComplete?:()=>void}} props */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function FocusDial(_ref) {
  var _labels$heading, _theme$primary, _theme$track, _theme$background, _labels$complete, _labels$running, _labels$ready, _labels$paused, _labels$pause, _labels$start, _labels$resume, _labels$reset;
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$minutes = _ref.minutes,
    minutes = _ref$minutes === void 0 ? 25 : _ref$minutes,
    onComplete = _ref.onComplete,
    _ref$labels = _ref.labels,
    labels = _ref$labels === void 0 ? {} : _ref$labels,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? {} : _ref$theme,
    appearanceProps = _objectWithoutProperties(_ref, _excluded);
  var part = appearance(_objectSpread({
    theme: theme
  }, appearanceProps));
  var duration = Math.max(1, Math.round(minutes * 60));
  var _useState = useState(duration),
    _useState2 = _slicedToArray(_useState, 2),
    remaining = _useState2[0],
    setRemaining = _useState2[1];
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    end = _useState4[0],
    setEnd = _useState4[1];
  var callback = useRef(onComplete);
  useEffect(function () {
    callback.current = onComplete;
  }, [onComplete]);
  useEffect(function () {
    if (end === null) return;
    function tick() {
      var left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRemaining(left);
      if (!left) {
        var _callback$current;
        clearInterval(timer);
        setEnd(null);
        (_callback$current = callback.current) === null || _callback$current === void 0 || _callback$current.call(callback);
      }
    }
    var timer = setInterval(tick, 200);
    return function () {
      return clearInterval(timer);
    };
  }, [end]);
  return /*#__PURE__*/_jsxs("section", _objectSpread(_objectSpread({
    "aria-label": "FocusDial"
  }, part("root", "rounded-[2rem] bg-[#133f45] p-6 text-center text-[#def4ec]")), {}, {
    children: [/*#__PURE__*/_jsx(Heading, _objectSpread(_objectSpread({}, part("heading", "text-2xl font-semibold")), {}, {
      children: (_labels$heading = labels.heading) !== null && _labels$heading !== void 0 ? _labels$heading : "Tiempo de enfoque"
    })), /*#__PURE__*/_jsx("div", _objectSpread(_objectSpread({}, part("ring", "mx-auto my-5 grid h-44 w-44 place-items-center rounded-full p-2", {
      background: "conic-gradient(".concat((_theme$primary = theme.primary) !== null && _theme$primary !== void 0 ? _theme$primary : "#f5bd82", " ").concat(remaining / duration * 360, "deg,").concat((_theme$track = theme.track) !== null && _theme$track !== void 0 ? _theme$track : "#326369", " 0)")
    })), {}, {
      children: /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({
        role: "timer"
      }, part("timer", "grid h-full w-full place-content-center rounded-full bg-[#133f45] font-mono text-4xl tabular-nums", {
        background: (_theme$background = theme.background) !== null && _theme$background !== void 0 ? _theme$background : theme.backgroundColor
      })), {}, {
        children: [String(Math.floor(remaining / 60)).padStart(2, "0"), ":", String(remaining % 60).padStart(2, "0")]
      }))
    })), /*#__PURE__*/_jsx("p", _objectSpread(_objectSpread({
      "aria-live": "polite"
    }, part("status", "mb-4 text-sm")), {}, {
      children: !remaining ? (_labels$complete = labels.complete) !== null && _labels$complete !== void 0 ? _labels$complete : "Sesión completada" : end ? (_labels$running = labels.running) !== null && _labels$running !== void 0 ? _labels$running : "Sesión en curso" : remaining === duration ? (_labels$ready = labels.ready) !== null && _labels$ready !== void 0 ? _labels$ready : "Listo para empezar" : (_labels$paused = labels.paused) !== null && _labels$paused !== void 0 ? _labels$paused : "Sesión en pausa"
    })), /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({}, part("controls", "flex flex-wrap justify-center gap-2")), {}, {
      children: [/*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
        type: "button"
      }, part("toggleButton", "rounded-full bg-[#f5bd82] px-5 py-2 font-semibold text-[#15373a]", {
        backgroundColor: theme.primary
      }, end ? "running" : undefined)), {}, {
        onClick: function onClick() {
          if (end) {
            setRemaining(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
            setEnd(null);
          } else {
            var seconds = remaining || duration;
            setRemaining(seconds);
            setEnd(Date.now() + seconds * 1000);
          }
        },
        children: end ? (_labels$pause = labels.pause) !== null && _labels$pause !== void 0 ? _labels$pause : "Pausar" : remaining === duration || !remaining ? (_labels$start = labels.start) !== null && _labels$start !== void 0 ? _labels$start : "Iniciar" : (_labels$resume = labels.resume) !== null && _labels$resume !== void 0 ? _labels$resume : "Continuar"
      })), /*#__PURE__*/_jsx("button", _objectSpread(_objectSpread({
        type: "button"
      }, part("resetButton", "rounded-full border border-white/60 px-4 py-2")), {}, {
        onClick: function onClick() {
          setEnd(null);
          setRemaining(duration);
        },
        children: (_labels$reset = labels.reset) !== null && _labels$reset !== void 0 ? _labels$reset : "Reiniciar"
      }))]
    }))]
  }));
}