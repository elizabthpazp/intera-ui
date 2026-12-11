/** @param {{form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string, offset?: number, title?: string, edition?: string, className?: string}} props */
export function PrintArtwork({ form, ink, overprint, offset, title, edition, className }: {
    form?: "orbit" | "fold" | "wave";
    ink?: string;
    overprint?: string;
    offset?: number;
    title?: string;
    edition?: string;
    className?: string;
}): React.JSX.Element;
/**
 * @param {{title?: string, form?: "orbit"|"fold"|"wave", ink?: string, overprint?: string,
 * edition?: string, defaultOffset?: number, onOffsetChange?: (offset:number)=>void}} props
 */
export default function PressPrint({ title, form, ink, overprint, edition, defaultOffset, onOffsetChange }: {
    title?: string;
    form?: "orbit" | "fold" | "wave";
    ink?: string;
    overprint?: string;
    edition?: string;
    defaultOffset?: number;
    onOffsetChange?: (offset: number) => void;
}): React.JSX.Element;
import React from "react";
