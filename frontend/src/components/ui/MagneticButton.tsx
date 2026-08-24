"use client";

import { useRef, type ReactNode } from "react";
import { useIsTouch } from "@/lib/hooks";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Magnetic hover wrapper: content eases toward the cursor within the
 * element's bounds, then springs back. Disabled on touch devices.
 */
export default function MagneticButton({
  children,
  className,
  strength = 0.4,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const touch = useIsTouch();

  const onMove = (e: React.MouseEvent) => {
    if (touch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0px, 0px)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn(
        "inline-block transition-transform duration-500 ease-lux will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
