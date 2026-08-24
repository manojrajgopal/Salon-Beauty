"use client";

import { useEffect, useRef, useState } from "react";
import { useIsTouch } from "@/lib/hooks";
import { lerp } from "@/lib/utils";

type CursorState = "default" | "link" | "image" | "drag" | "explore" | "view" | "booking";

const LABELS: Partial<Record<CursorState, string>> = {
  drag: "Drag",
  explore: "Explore",
  view: "View",
  booking: "Book",
  image: "View",
};

/**
 * Premium custom cursor that lerps toward the pointer and morphs
 * between contextual states declared via [data-cursor] attributes.
 * Fully disabled on touch / coarse-pointer devices.
 */
export default function Cursor() {
  const touch = useIsTouch();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (touch) return;
    document.documentElement.classList.add("cursor-none");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      const target = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor]");
      const next = (target?.dataset.cursor as CursorState) || "default";
      setState((s) => (s === next ? s : next));
    };
    const onLeave = () => setVisible(false);
    const onDown = () => ringRef.current?.style.setProperty("--press", "0.8");
    const onUp = () => ringRef.current?.style.setProperty("--press", "1");

    const render = () => {
      ring.x = lerp(ring.x, pos.x, 0.18);
      ring.y = lerp(ring.y, pos.y, 0.18);
      if (dotRef.current)
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      if (ringRef.current)
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(var(--press, 1))`;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.classList.remove("cursor-none");
    };
  }, [touch]);

  if (touch) return null;

  const label = LABELS[state];
  const expanded = state !== "default" && state !== "link";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.3s" }}
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent"
        style={{ opacity: state === "link" ? 0 : 1, transition: "opacity 0.3s" }}
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border border-accent/60 text-[10px] uppercase tracking-widest2 text-accent transition-[width,height,background-color,color] duration-500 ease-lux"
        style={{
          width: expanded ? 84 : state === "link" ? 46 : 34,
          height: expanded ? 84 : state === "link" ? 46 : 34,
          backgroundColor: expanded ? "rgb(var(--accent))" : "transparent",
          color: expanded ? "rgb(var(--bg))" : "rgb(var(--accent))",
        }}
      >
        {label}
      </div>
    </div>
  );
}
