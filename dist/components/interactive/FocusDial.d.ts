/** @param {import("../../lib/appearance").Appearance<"heading"|"ring"|"timer"|"status"|"controls"|"toggleButton"|"resetButton"|"running"> & {labels?: Partial<Record<"heading"|"complete"|"running"|"ready"|"paused"|"pause"|"start"|"resume"|"reset",string>>, headingAs?: "h2"|"h3"|"h4", minutes?:number, onComplete?:()=>void}} props */
export default function FocusDial({ headingAs: Heading, minutes, onComplete, labels, theme, ...appearanceProps }: import("../../lib/appearance").Appearance<"heading" | "ring" | "timer" | "status" | "controls" | "toggleButton" | "resetButton" | "running"> & {
    labels?: Partial<Record<"heading" | "complete" | "running" | "ready" | "paused" | "pause" | "start" | "resume" | "reset", string>>;
    headingAs?: "h2" | "h3" | "h4";
    minutes?: number;
    onComplete?: () => void;
}): React.JSX.Element;
import React from "react";
