"use client";

import { type ReactNode } from "react";
import RevealText from "./RevealText";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  index?: string;
  dark?: boolean;
}

/** Reusable editorial section header with eyebrow, index and reveal. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  titleClassName,
  index,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {(eyebrow || index) && (
        <Reveal className="flex items-center gap-4">
          {index && (
            <span className="font-mono text-xs text-subtle tabular-nums">{index}</span>
          )}
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        </Reveal>
      )}
      <RevealText
        as="h2"
        text={title}
        className={cn(
          "font-display display-lg text-balance max-w-4xl",
          align === "center" && "mx-auto",
          titleClassName
        )}
      />
      {intro && (
        <Reveal
          delay={0.15}
          className={cn(
            "max-w-xl text-muted text-pretty leading-relaxed",
            align === "center" && "mx-auto"
          )}
        >
          {intro}
        </Reveal>
      )}
    </div>
  );
}
