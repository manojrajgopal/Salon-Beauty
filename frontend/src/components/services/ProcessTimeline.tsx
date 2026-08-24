"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface Step {
  step: string;
  title: string;
  description: string;
}

export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set("[data-step]", { opacity: 1, x: 0 });
        return;
      }
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          x: 40,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      });
      gsap.fromTo(
        "[data-progress]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 70%", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative pl-10 md:pl-16">
      <div className="absolute left-[3px] top-2 h-full w-px bg-fg/10 md:left-[7px]">
        <div data-progress className="h-full w-full origin-top scale-y-0 bg-accent" />
      </div>
      <div className="flex flex-col gap-16">
        {steps.map((s) => (
          <div key={s.step} data-step className="relative">
            <span className="absolute -left-10 top-2 flex h-2 w-2 items-center justify-center rounded-full bg-accent md:-left-16" />
            <span className="font-mono text-sm text-accent">{s.step}</span>
            <h3 className="mt-2 font-display text-3xl md:text-4xl">{s.title}</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-muted">{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
