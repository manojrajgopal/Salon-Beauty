"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Pins a section and translates its track horizontally as the user
 * scrolls vertically. Falls back to a native horizontal scroll on
 * touch / reduced motion.
 */
export default function HorizontalScroll({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (prefersReducedMotion() || isTouch) return;
    const gsap = ensureGsap();

    const ctx = gsap.context(() => {
      const el = track.current;
      const sec = section.current;
      if (!el || !sec) return;

      const getScroll = () => -(el.scrollWidth - window.innerWidth);

      const tween = gsap.to(el, {
        x: getScroll,
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => `+=${el.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      return () => tween.kill();
    }, section);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={section} className={className}>
      <div
        ref={track}
        className="flex w-max gap-6 overflow-x-auto px-[clamp(1.25rem,5vw,5rem)] [scrollbar-width:none] md:overflow-x-visible md:will-change-transform"
      >
        {children}
      </div>
    </section>
  );
}
