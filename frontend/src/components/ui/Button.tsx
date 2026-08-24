"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import MagneticButton from "./MagneticButton";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  className?: string;
  magnetic?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  cursor?: string;
  ariaLabel?: string;
}

const base =
  "group relative inline-flex items-center justify-center gap-3 rounded-full font-sans font-medium tracking-wide transition-colors duration-500 ease-lux disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-bg hover:bg-accent",
  outline: "border border-fg/25 text-fg hover:border-accent hover:text-accent",
  ghost: "text-fg hover:text-accent",
  light: "bg-bg text-fg hover:bg-accent hover:text-bg",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-xs uppercase tracking-widest2",
  md: "px-7 py-3.5 text-sm",
  lg: "px-9 py-4 text-sm uppercase tracking-widest2",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  magnetic = true,
  type = "button",
  disabled,
  cursor = "explore",
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
  );

  const inner = href ? (
    <Link href={href} className={classes} data-cursor={cursor} aria-label={ariaLabel}>
      {content}
    </Link>
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      data-cursor={cursor}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );

  return magnetic ? <MagneticButton strength={0.3}>{inner}</MagneticButton> : inner;
}
