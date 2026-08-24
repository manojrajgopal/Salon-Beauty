"use client";

import { cn } from "@/lib/utils";

interface FilterChipsProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}

/** Pill-style filter selector with an animated active state. */
export default function FilterChips({
  options,
  value,
  onChange,
  className,
}: FilterChipsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)} role="tablist">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            data-cursor="link"
            onClick={() => onChange(opt.value)}
            className={cn(
              "rounded-full border px-5 py-2.5 text-sm transition-all duration-400 ease-lux",
              active
                ? "border-accent bg-accent text-bg"
                : "border-fg/15 text-muted hover:border-fg/40 hover:text-fg"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
