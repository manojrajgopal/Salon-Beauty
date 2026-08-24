"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { imageReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  rounded?: boolean;
}

/** Clip-path + scale image reveal on scroll, wrapping next/image. */
export default function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  fill = true,
  width,
  height,
  rounded,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => imageReveal(ref.current), []);

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden bg-surface",
        rounded && "rounded-[2px]",
        className
      )}
      style={{ clipPath: "inset(0 0 0 0)" }}
    >
      <Image
        data-reveal-img
        src={src}
        alt={alt}
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        sizes={sizes}
        priority={priority}
        className={cn("object-cover will-change-transform", imgClassName)}
      />
    </div>
  );
}
