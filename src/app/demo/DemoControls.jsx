"use client";
import React, { useEffect, useState } from "react";

export default function DemoControls({ children }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <fieldset disabled={!ready} className="min-w-0">{children}</fieldset>;
}
