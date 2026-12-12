/** @param {import("../../lib/appearance").Appearance<"heading"|"amountLabel"|"amount"|"people"|"peopleLabel"|"controls"|"decrease"|"count"|"increase"|"tips"|"tipLabel"|"choices"|"tip"|"summary"|"total"|"share"|"selectedTip"> & {labels?: Partial<Record<"heading"|"amount"|"people"|"decrease"|"increase"|"tip"|"total"|"error",string>>, locale?:string, headingAs?: "h2"|"h3"|"h4", initialAmount?:number, currency?:string}} props */
export default function PennySplit({ headingAs: Heading, initialAmount, currency, labels, locale, theme, ...appearanceProps }: import("../../lib/appearance").Appearance<"heading" | "amountLabel" | "amount" | "people" | "peopleLabel" | "controls" | "decrease" | "count" | "increase" | "tips" | "tipLabel" | "choices" | "tip" | "summary" | "total" | "share" | "selectedTip"> & {
    labels?: Partial<Record<"heading" | "amount" | "people" | "decrease" | "increase" | "tip" | "total" | "error", string>>;
    locale?: string;
    headingAs?: "h2" | "h3" | "h4";
    initialAmount?: number;
    currency?: string;
}): React.JSX.Element;
import React from "react";
