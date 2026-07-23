"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    if (!glow || window.matchMedia("(pointer: coarse)").matches) return;

    const move = (event: PointerEvent) => {
      glow.style.transform = `translate3d(${event.clientX - 170}px, ${event.clientY - 170}px, 0)`;
      glow.style.opacity = "1";
    };
    const leave = () => { glow.style.opacity = "0"; };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
