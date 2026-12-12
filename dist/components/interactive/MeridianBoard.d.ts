/** @param {import("../../lib/appearance").Appearance<"heading"|"controls"|"label"|"input"|"results"|"error"|"row"|"city"|"indicator"|"details"|"time"|"date"|"day"|"night"> & {labels?: Partial<Record<"heading"|"date"|"time"|"error",string>>, locale?:string, headingAs?: "h2"|"h3"|"h4", zones?:string[][], initialDate?:string}} props */
export default function MeridianBoard({ headingAs: Heading, zones, initialDate, labels, locale, theme, ...appearanceProps }: import("../../lib/appearance").Appearance<"heading" | "controls" | "label" | "input" | "results" | "error" | "row" | "city" | "indicator" | "details" | "time" | "date" | "day" | "night"> & {
    labels?: Partial<Record<"heading" | "date" | "time" | "error", string>>;
    locale?: string;
    headingAs?: "h2" | "h3" | "h4";
    zones?: string[][];
    initialDate?: string;
}): React.JSX.Element;
import React from "react";
