"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { parallax } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  children?: ReactNode;
  amount?: number;
  className?: string;
}

/** Wrap any content in a scroll-driven vertical parallax. */
export function Parallax({ children, amount = 80, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => parallax(ref.current, amount), [amount]);
  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  amount?: number;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}

/** A cropped image that drifts against the scroll (overscans to avoid gaps). */
export function ParallaxImage({
  src,
  alt,
  amount = 80,
  className,
  imgClassName,
  sizes = "100vw",
  priority,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => parallax(ref.current, amount), [amount]);
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        ref={ref}
        className="absolute inset-0 will-change-transform"
        style={{ top: `-${amount + 20}px`, bottom: `-${amount + 20}px` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imgClassName)}
        />
      </div>
    </div>
  );
}
