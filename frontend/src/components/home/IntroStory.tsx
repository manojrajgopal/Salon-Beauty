"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

const lines = [
  "Beauty is not something",
  "you wear. It is something",
  "you experience.",
];

export default function IntroStory() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-story-word]");
      if (prefersReducedMotion()) {
        gsap.set(words, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="edge py-section">
      <p className="eyebrow mb-12">Our belief</p>
      <h2 className="font-display display-xl max-w-5xl text-balance leading-[1.02]">
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((word, wi) => (
              <span key={wi} data-story-word className="inline-block">
                {word}&nbsp;
              </span>
            ))}
          </span>
        ))}
      </h2>
    </section>
  );
}
