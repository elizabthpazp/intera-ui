/**
 * @typedef {{id:string, label:string, preview:React.ReactNode}} Proof
 * @param {import("../../lib/appearance").Appearance<"header"|"heading"|"count"|"stack"|"backSheet"|"middleSheet"|"preview"|"favoriteButton"|"favorites"|"favoritesLabel"|"favorite"|"controls"|"previousButton"|"caption"|"nextButton"|"saved"> & {labels?: Partial<Record<"previous"|"next"|"favorites"|"bookmark",string>>, icons?: Partial<Record<"Bookmark"|"ArrowLeft"|"ArrowRight",React.ElementType>>, items:Proof[], value?:string, onChange?:(id:string)=>void, onShortlistChange?:(ids:string[])=>void, label?:string}} props
 */
export default function ProofDeck({ items, value, onChange, onShortlistChange, label, labels, icons, theme, ...appearanceProps }: import("../../lib/appearance").Appearance<"header" | "heading" | "count" | "stack" | "backSheet" | "middleSheet" | "preview" | "favoriteButton" | "favorites" | "favoritesLabel" | "favorite" | "controls" | "previousButton" | "caption" | "nextButton" | "saved"> & {
    labels?: Partial<Record<"previous" | "next" | "favorites" | "bookmark", string>>;
    icons?: Partial<Record<"Bookmark" | "ArrowLeft" | "ArrowRight", React.ElementType>>;
    items: Proof[];
    value?: string;
    onChange?: (id: string) => void;
    onShortlistChange?: (ids: string[]) => void;
    label?: string;
}): React.JSX.Element;
export type Proof = {
    id: string;
    label: string;
    preview: React.ReactNode;
};
import React from "react";
