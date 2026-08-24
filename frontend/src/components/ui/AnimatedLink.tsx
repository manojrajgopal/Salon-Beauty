"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  cursor?: string;
}

/** Text link with an origin-swapping animated underline. */
export default function AnimatedLink({
  href,
  children,
  className,
  cursor = "link",
}: AnimatedLinkProps) {
  return (
    <Link
      href={href}
      data-cursor={cursor}
      className={cn("link-underline inline-block", className)}
    >
      {children}
    </Link>
  );
}
