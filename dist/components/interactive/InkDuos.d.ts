/**
 * @typedef {{id:string, label:string, ink:string, overprint:string}} InkPair
 * @param {{options:InkPair[], value?:string, onChange?:(id:string)=>void, label?:string}} props
 */
export default function InkDuos({ options, value, onChange, label }: {
    options: InkPair[];
    value?: string;
    onChange?: (id: string) => void;
    label?: string;
}): React.JSX.Element;
export type InkPair = {
    id: string;
    label: string;
    ink: string;
    overprint: string;
};
import React from "react";
