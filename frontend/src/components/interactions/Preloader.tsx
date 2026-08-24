"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";

/**
 * Luxury preloader: an ambient count-up and brand reveal, then a
 * curtain lift into the site. Shows once per browser session.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const seen =
      typeof window !== "undefined" && sessionStorage.getItem("lumea-preloaded");
    if (seen) {
      setActive(false);
      return;
    }

    document.documentElement.classList.add("lenis-stopped");
    const gsap = ensureGsap();

    const finish = () => {
      sessionStorage.setItem("lumea-preloaded", "1");
      document.documentElement.classList.remove("lenis-stopped");
      setActive(false);
    };

    if (prefersReducedMotion()) {
      const t = window.setTimeout(finish, 400);
      return () => window.clearTimeout(t);
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.to(counter, {
      v: 100,
      duration: 2.1,
      ease: "power2.inOut",
      onUpdate: () => {
        if (countRef.current)
          countRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
      },
    })
      .from(
        ".pre-word",
        { yPercent: 120, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.12 },
        0.2
      )
      .to(".pre-line", { scaleX: 1, duration: 1.6, ease: "power3.inOut" }, 0.2)
      .to(".pre-content", { opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.15")
      .to(root.current, {
        yPercent: -100,
        duration: 1.1,
        ease: "expo.inOut",
      });

    return () => {
      tl.kill();
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, []);

  if (!active) return null;

  return (
    <div
      ref={root}
      className="theme-dark fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg text-fg"
    >
      <div className="pre-content flex flex-col items-center gap-8 px-6 text-center">
        <span className="eyebrow overflow-hidden">
          <span className="pre-word inline-block">{site.tagline}</span>
        </span>
        <h1 className="font-display text-5xl md:text-7xl overflow-hidden">
          <span className="pre-word inline-block">{site.name}</span>
        </h1>
        <div className="relative mt-4 h-px w-56 max-w-[70vw] overflow-hidden bg-fg/15">
          <div className="pre-line h-full w-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>
      <div className="absolute bottom-8 right-6 font-mono text-sm text-subtle md:bottom-12 md:right-12">
        <span ref={countRef}>000</span>
        <span className="text-accent">%</span>
      </div>
    </div>
  );
}
