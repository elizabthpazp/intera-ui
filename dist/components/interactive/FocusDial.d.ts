/** @param {{headingAs?: "h2"|"h3"|"h4", minutes?:number, onComplete?:()=>void}} props */
export default function FocusDial({ headingAs: Heading, minutes, onComplete, }: {
    headingAs?: "h2" | "h3" | "h4";
    minutes?: number;
    onComplete?: () => void;
}): React.JSX.Element;
import React from "react";
