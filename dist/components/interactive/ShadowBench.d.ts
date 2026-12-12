/** @param {import("../../lib/appearance").Appearance<"heading"|"stage"|"preview"|"controls"|"control"|"slider"|"value"|"codeLabel"|"code"> & {labels?: Partial<Record<"heading"|"preview"|"horizontal"|"vertical"|"blur"|"code",string>>, headingAs?: "h2"|"h3"|"h4", color?:string, onChange?:(shadow:string)=>void}} props */
export default function ShadowBench({ headingAs: Heading, color, onChange, labels, theme, ...appearanceProps }: import("../../lib/appearance").Appearance<"heading" | "stage" | "preview" | "controls" | "control" | "slider" | "value" | "codeLabel" | "code"> & {
    labels?: Partial<Record<"heading" | "preview" | "horizontal" | "vertical" | "blur" | "code", string>>;
    headingAs?: "h2" | "h3" | "h4";
    color?: string;
    onChange?: (shadow: string) => void;
}): React.JSX.Element;
import React from "react";
