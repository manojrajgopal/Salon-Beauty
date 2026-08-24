"use client";

import { useEffect, useRef, type ElementType } from "react";
import { textReveal } from "@/lib/animations";
import { splitWords, cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  start?: string;
}

/**
 * Word-by-word masked text reveal. Each word rides up from behind a
 * clipped line. Falls back to plain text under reduced motion.
 */
export default function RevealText({
  text,
  as: Tag = "span",
  className,
  wordClassName,
  delay = 0,
  stagger = 0.055,
  start,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const words = splitWords(text);

  useEffect(() => {
    return textReveal(ref.current, "[data-word]", { delay, stagger, start });
  }, [delay, stagger, start, text]);

  return (
    // @ts-expect-error dynamic tag ref
    <Tag ref={ref} className={cn("inline", className)} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true">
          <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
            <span data-word className={cn("inline-block will-change-transform", wordClassName)}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
