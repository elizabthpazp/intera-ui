/**
 * @typedef {{id:string, label:string, ink:string, overprint:string}} InkPair
 * @param {import("../../lib/appearance").Appearance<"heading"|"options"|"option"|"input"|"swatch"|"name"|"footer"|"colors"|"copyButton"|"copyLabel"|"manual"|"code"|"selectedSwatch"> & {labels?: Partial<Record<"copy"|"copied"|"manual",string>>, icons?: Partial<Record<"Check"|"Copy",React.ElementType>>, options:InkPair[], value?:string, onChange?:(id:string)=>void, label?:string}} props
 */
export default function InkDuos({ options, value, onChange, label, labels, icons, theme, ...appearanceProps }: import("../../lib/appearance").Appearance<"heading" | "options" | "option" | "input" | "swatch" | "name" | "footer" | "colors" | "copyButton" | "copyLabel" | "manual" | "code" | "selectedSwatch"> & {
    labels?: Partial<Record<"copy" | "copied" | "manual", string>>;
    icons?: Partial<Record<"Check" | "Copy", React.ElementType>>;
    options: InkPair[];
    value?: string;
    onChange?: (id: string) => void;
    label?: string;
}): React.JSX.Element;
export type InkPair = {
    id: string;
    label: string;
    ink: string;
    overprint: string;
};
import React from "react";
