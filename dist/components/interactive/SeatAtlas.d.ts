/** @param {{headingAs?: "h2"|"h3"|"h4", rows?:string[], seatsPerRow?:number, occupied?:string[], onConfirm?:(seats:string[])=>void}} props */
export default function SeatAtlas({ headingAs: Heading, rows, seatsPerRow, occupied, onConfirm, }: {
    headingAs?: "h2" | "h3" | "h4";
    rows?: string[];
    seatsPerRow?: number;
    occupied?: string[];
    onConfirm?: (seats: string[]) => void;
}): React.JSX.Element;
import React from "react";
