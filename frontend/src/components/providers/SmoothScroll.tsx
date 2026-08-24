"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { ensureGsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

let lenisSingleton: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenisSingleton;
}

/**
 * Premium smooth scrolling via Lenis, synced with GSAP ScrollTrigger.
 * Respects prefers-reduced-motion by disabling smoothing entirely.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    ensureGsap();

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisSingleton = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    ensureGsap().ticker.add(onRaf);
    ensureGsap().ticker.lagSmoothing(0);

    return () => {
      ensureGsap().ticker.remove(onRaf);
      lenis.destroy();
      lenisSingleton = null;
    };
  }, []);

  // Scroll to top + refresh triggers on route change.
  useEffect(() => {
    lenisSingleton?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 240);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <>{children}</>;
}
