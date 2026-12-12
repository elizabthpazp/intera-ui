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
export function appearance({
  className,
  style,
  theme = {},
  classNames = {},
  styles = {},
}) {
  const { primary, text, shadow, track, ...root } = theme;
  if (text != null) root.color = text;
  if (shadow != null) root.boxShadow = shadow;
  if (primary != null) root.accentColor = primary;

  return function part(name, defaults, baseStyle, state) {
    const isRoot = name === "root";
    const typography = {};
    if (!isRoot && theme.fontFamily != null) typography.fontFamily = "inherit";
    if (!isRoot && theme.fontSize != null) typography.fontSize = "inherit";
    return {
      "data-slot": name,
      "data-state": state || undefined,
      className: cn(
        defaults,
        classNames[name],
        state && classNames[state],
        isRoot && className,
      ),
      style: {
        ...baseStyle,
        ...typography,
        ...(isRoot && root),
        ...styles[name],
        ...(state && styles[state]),
        ...(isRoot && style),
      },
    };
  };
}
