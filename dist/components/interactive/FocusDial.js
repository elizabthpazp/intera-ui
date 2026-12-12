"use client";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useEffect, useRef, useState } from "react";

/** @param {{headingAs?: "h2"|"h3"|"h4", minutes?:number, onComplete?:()=>void}} props */
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function FocusDial(_ref) {
  var _ref$headingAs = _ref.headingAs,
    Heading = _ref$headingAs === void 0 ? "h2" : _ref$headingAs,
    _ref$minutes = _ref.minutes,
    minutes = _ref$minutes === void 0 ? 25 : _ref$minutes,
    onComplete = _ref.onComplete;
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
  return /*#__PURE__*/_jsxs("section", {
    "aria-label": "FocusDial",
    className: "rounded-[2rem] bg-[#133f45] p-6 text-center text-[#def4ec]",
    children: [/*#__PURE__*/_jsx(Heading, {
      className: "text-2xl font-semibold",
      children: "Tiempo de enfoque"
    }), /*#__PURE__*/_jsx("div", {
      className: "mx-auto my-5 grid h-44 w-44 place-items-center rounded-full p-2",
      style: {
        background: "conic-gradient(#f5bd82 ".concat(remaining / duration * 360, "deg,#326369 0)")
      },
      children: /*#__PURE__*/_jsxs("div", {
        role: "timer",
        className: "grid h-full w-full place-content-center rounded-full bg-[#133f45] font-mono text-4xl tabular-nums",
        children: [String(Math.floor(remaining / 60)).padStart(2, "0"), ":", String(remaining % 60).padStart(2, "0")]
      })
    }), /*#__PURE__*/_jsx("p", {
      "aria-live": "polite",
      className: "mb-4 text-sm",
      children: !remaining ? "Sesión completada" : end ? "Sesión en curso" : remaining === duration ? "Listo para empezar" : "Sesión en pausa"
    }), /*#__PURE__*/_jsxs("div", {
      className: "flex flex-wrap justify-center gap-2",
      children: [/*#__PURE__*/_jsx("button", {
        type: "button",
        className: "rounded-full bg-[#f5bd82] px-5 py-2 font-semibold text-[#15373a]",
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
        children: end ? "Pausar" : remaining === duration || !remaining ? "Iniciar" : "Continuar"
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "rounded-full border border-white/60 px-4 py-2",
        onClick: function onClick() {
          setEnd(null);
          setRemaining(duration);
        },
        children: "Reiniciar"
      })]
    })]
  });
}