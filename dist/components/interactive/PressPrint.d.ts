/** @param {{form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string, offset?: number, title?: string, edition?: string, className?: string, posterStyle?:PosterStyle, style?:React.CSSProperties, "data-slot"?:string}} props */
export function PrintArtwork({ form, ink, overprint, offset, title, edition, className, posterStyle, style, "data-slot": slot, }: {
    form?: "orbit" | "fold" | "wave";
    ink?: string;
    overprint?: string;
    offset?: number;
    title?: string;
    edition?: string;
    className?: string;
    posterStyle?: PosterStyle;
    style?: React.CSSProperties;
    "data-slot"?: string;
}): React.JSX.Element;
/**
 * @param {import("../../lib/appearance").Appearance<"poster"|"canvas"|"controls"|"label"|"slider"|"value"|"downloadButton"|"error"> & {labels?: Partial<Record<"poster"|"download"|"offset"|"register"|"error",string>>, icons?: Partial<Record<"Download"|"MoveHorizontal",React.ElementType>>, posterStyle?:PosterStyle, title?: string, form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string,
 * edition?: string, defaultOffset?: number, onOffsetChange?: (offset:number)=>void}} props
 */
export default function PressPrint({ title, form, ink, overprint, edition, defaultOffset, onOffsetChange, labels, icons, posterStyle, theme, ...appearanceProps }: import("../../lib/appearance").Appearance<"poster" | "canvas" | "controls" | "label" | "slider" | "value" | "downloadButton" | "error"> & {
    labels?: Partial<Record<"poster" | "download" | "offset" | "register" | "error", string>>;
    icons?: Partial<Record<"Download" | "MoveHorizontal", React.ElementType>>;
    posterStyle?: PosterStyle;
    title?: string;
    form?: "orbit" | "fold" | "wave";
    ink?: string;
    overprint?: string;
    edition?: string;
    defaultOffset?: number;
    onOffsetChange?: (offset: number) => void;
}): React.JSX.Element;
export type PosterStyle = {
    paper?: string;
    brand?: string;
    editionLabel?: string;
    brandFont?: string;
    editionFont?: string;
    titleFont?: string;
};
import React from "react";
