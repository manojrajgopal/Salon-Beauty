"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface BeforeAfterProps {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

/** Draggable before/after image comparison with keyboard support. */
export default function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  className,
}: BeforeAfterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, p)));
  }, []);

  const onDown = (clientX: number) => {
    dragging.current = true;
    setFromClientX(clientX);
  };
  const onMove = (clientX: number) => {
    if (dragging.current) setFromClientX(clientX);
  };
  const stop = () => (dragging.current = false);

  return (
    <div
      ref={ref}
      className={cn(
        "relative aspect-[4/5] w-full select-none overflow-hidden rounded-[3px] bg-surface md:aspect-[16/10]",
        className
      )}
      data-cursor="drag"
      onMouseDown={(e) => onDown(e.clientX)}
      onMouseMove={(e) => onMove(e.clientX)}
      onMouseUp={stop}
      onMouseLeave={stop}
      onTouchStart={(e) => onDown(e.touches[0].clientX)}
      onTouchMove={(e) => onMove(e.touches[0].clientX)}
      onTouchEnd={stop}
    >
      {/* After (full) */}
      <Image src={after} alt={afterLabel} fill sizes="(max-width:768px) 100vw, 60vw" className="object-cover" />
      <span className="absolute bottom-4 right-4 z-10 rounded-full bg-charcoal/60 px-3 py-1 text-xs uppercase tracking-widest2 text-ivory backdrop-blur">
        {afterLabel}
      </span>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image src={before} alt={beforeLabel} fill sizes="(max-width:768px) 100vw, 60vw" className="object-cover" />
        <span className="absolute bottom-4 left-4 z-10 rounded-full bg-charcoal/60 px-3 py-1 text-xs uppercase tracking-widest2 text-ivory backdrop-blur">
          {beforeLabel}
        </span>
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-20 flex items-center"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div className="h-full w-px bg-ivory/80" />
        <button
          type="button"
          role="slider"
          aria-label="Comparison slider"
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          }}
          className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/60 bg-charcoal/40 text-ivory backdrop-blur"
        >
          <span className="text-lg leading-none">⟷</span>
        </button>
      </div>
    </div>
  );
}
