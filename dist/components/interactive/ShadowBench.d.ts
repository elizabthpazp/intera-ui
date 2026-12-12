/** @param {{headingAs?: "h2"|"h3"|"h4", color?:string, onChange?:(shadow:string)=>void}} props */
export default function ShadowBench({ headingAs: Heading, color, onChange, }: {
    headingAs?: "h2" | "h3" | "h4";
    color?: string;
    onChange?: (shadow: string) => void;
}): React.JSX.Element;
import React from "react";
