/** @param {import("../../lib/appearance").Appearance<"heading"|"stage"|"map"|"row"|"rowLabel"|"seat"|"legend"|"summary"|"confirmButton"|"occupiedSeat"|"selectedSeat"|"availableSeat"|"confirmed"> & {labels?: Partial<Record<"heading"|"stage"|"occupied"|"confirmed"|"selection"|"empty"|"confirm",string>>, icons?: Partial<Record<"Armchair",React.ElementType>>, headingAs?: "h2"|"h3"|"h4", rows?:string[], seatsPerRow?:number, occupied?:string[], onConfirm?:(seats:string[])=>void}} props */
export default function SeatAtlas({ headingAs: Heading, rows, seatsPerRow, occupied, onConfirm, labels, icons, theme, ...appearanceProps }: import("../../lib/appearance").Appearance<"heading" | "stage" | "map" | "row" | "rowLabel" | "seat" | "legend" | "summary" | "confirmButton" | "occupiedSeat" | "selectedSeat" | "availableSeat" | "confirmed"> & {
    labels?: Partial<Record<"heading" | "stage" | "occupied" | "confirmed" | "selection" | "empty" | "confirm", string>>;
    icons?: Partial<Record<"Armchair", React.ElementType>>;
    headingAs?: "h2" | "h3" | "h4";
    rows?: string[];
    seatsPerRow?: number;
    occupied?: string[];
    onConfirm?: (seats: string[]) => void;
}): React.JSX.Element;
import React from "react";
