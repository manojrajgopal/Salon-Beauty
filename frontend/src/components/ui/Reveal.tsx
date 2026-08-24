"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { fadeReveal, scaleReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  y?: number;
  variant?: "fade" | "scale";
  start?: string;
}

/** Scroll-triggered fade/scale reveal for any block of content. */
export default function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  y,
  variant = "fade",
  start,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    const fn = variant === "scale" ? scaleReveal : fadeReveal;
    return fn(el, { delay, y, start });
  }, [delay, y, variant, start]);
  return (
    // @ts-expect-error dynamic tag ref
    <Tag ref={ref} className={cn("opacity-0", className)} style={{ willChange: "transform, opacity" }}>
      {children}
    </Tag>
  );
}
