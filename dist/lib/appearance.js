function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["primary", "text", "shadow", "track"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
import { cn } from "./utils";

/** @typedef {import("react").CSSProperties} CSS */

/**
 * @template {string} Part
 * @typedef {Object} Appearance
 * @property {string} [className]
 * @property {CSS} [style]
 * @property {CSS & {primary?:string, text?:string, shadow?:CSS["boxShadow"], track?:string}} [theme]
 * @property {Partial<Record<Part | "root",string>>} [classNames]
 * @property {Partial<Record<Part | "root",CSS>>} [styles]
 */

/** Resolve each instance independently. State overrides come after base parts. */
export function appearance(_ref) {
  var className = _ref.className,
    style = _ref.style,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? {} : _ref$theme,
    _ref$classNames = _ref.classNames,
    classNames = _ref$classNames === void 0 ? {} : _ref$classNames,
    _ref$styles = _ref.styles,
    styles = _ref$styles === void 0 ? {} : _ref$styles;
  var primary = theme.primary,
    text = theme.text,
    shadow = theme.shadow,
    track = theme.track,
    root = _objectWithoutProperties(theme, _excluded);
  if (text != null) root.color = text;
  if (shadow != null) root.boxShadow = shadow;
  if (primary != null) root.accentColor = primary;
  return function part(name, defaults, baseStyle, state) {
    var isRoot = name === "root";
    var typography = {};
    if (!isRoot && theme.fontFamily != null) typography.fontFamily = "inherit";
    if (!isRoot && theme.fontSize != null) typography.fontSize = "inherit";
    return {
      "data-slot": name,
      "data-state": state || undefined,
      className: cn(defaults, classNames[name], state && classNames[state], isRoot && className),
      style: _objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread({}, baseStyle), typography), isRoot && root), styles[name]), state && styles[state]), isRoot && style)
    };
  };
}