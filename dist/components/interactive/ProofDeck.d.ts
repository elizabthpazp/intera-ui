/**
 * @typedef {{id:string, label:string, preview:React.ReactNode}} Proof
 * @param {{items:Proof[], value?:string, onChange?:(id:string)=>void, onShortlistChange?:(ids:string[])=>void, label?:string}} props
 */
export default function ProofDeck({ items, value, onChange, onShortlistChange, label }: {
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
