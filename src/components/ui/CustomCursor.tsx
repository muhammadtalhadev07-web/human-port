"use client";

import { useEffect, useRef, useState } from "react";

/* Custom cursor: a small white dot at the pointer plus a thin outlined
   circle (~36px) that follows with a slight lag (requestAnimationFrame
   lerp). It grows to ~64px and fills slightly over links, buttons and
   [data-cursor] elements. Fine-pointer devices only — it never renders on
   touch devices, and it is pointer-events-none so it can never block a
   click. The native cursor is hidden only under (pointer: fine), see
   globals.css. */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    setEnabled(true);

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let hovering = false;
    let visible = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      visible = true;
      const target = e.target as HTMLElement | null;
      hovering = Boolean(target?.closest("a, button, [data-cursor]"));
    };
    const onLeave = () => {
      visible = false;
    };

    const loop = () => {
      // Ring follows with lag; dot sits exactly on the pointer.
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        dot.style.opacity = visible ? "1" : "0";
      }
      if (ring) {
        const scale = hovering ? 64 / 36 : 1;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${scale})`;
        ring.style.opacity = visible ? "1" : "0";
        ring.style.backgroundColor = hovering
          ? "rgba(245, 245, 245, 0.12)"
          : "rgba(245, 245, 245, 0)";
        ring.style.borderColor = hovering
          ? "rgba(245, 245, 245, 0.9)"
          : "rgba(245, 245, 245, 0.7)";
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
    </>
  );
}
