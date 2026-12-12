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
export function appearance({ className, style, theme, classNames, styles, }: {
    className: any;
    style: any;
    theme?: {};
    classNames?: {};
    styles?: {};
}): (name: any, defaults: any, baseStyle: any, state: any) => {
    "data-slot": any;
    "data-state": any;
    className: string;
    style: any;
};
export type CSS = import("react").CSSProperties;
export type Appearance<Part extends string> = {
    className?: string;
    style?: CSS;
    theme?: CSS & {
        primary?: string;
        text?: string;
        shadow?: CSS["boxShadow"];
        track?: string;
    };
    classNames?: Partial<Record<Part | "root", string>>;
    styles?: Partial<Record<Part | "root", CSS>>;
};
