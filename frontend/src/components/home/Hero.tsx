"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import HeroCanvas from "@/components/three/HeroCanvas";
import MagneticButton from "@/components/ui/MagneticButton";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set("[data-hero]", { opacity: 1, y: 0 });
        return;
      }
      const tl = gsap.timeline({ delay: 0.35 });
      tl.from("[data-hero-eyebrow]", { opacity: 0, y: 20, duration: 0.9, ease: "power3.out" })
        .from(
          "[data-hero-line] > span",
          { yPercent: 120, duration: 1.15, ease: "expo.out", stagger: 0.12 },
          "-=0.5"
        )
        .from(
          "[data-hero-sub]",
          { opacity: 0, y: 24, duration: 1, ease: "power3.out" },
          "-=0.7"
        )
        .from(
          "[data-hero-cta]",
          { opacity: 0, y: 20, duration: 0.9, ease: "power3.out", stagger: 0.12 },
          "-=0.7"
        )
        .from(
          "[data-hero-meta]",
          { opacity: 0, duration: 1, stagger: 0.1 },
          "-=0.6"
        );

      // Subtle parallax on scroll
      gsap.to("[data-hero-content]", {
        yPercent: 24,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const lines = ["Beauty,", "composed", "for you."];

  return (
    <section
      ref={root}
      className="theme-dark relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-bg text-fg"
    >
      <HeroCanvas className="absolute inset-0 opacity-90" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(var(--bg))_92%)]" />

      <div data-hero-content className="edge relative z-10 pt-28">
        <p data-hero-eyebrow className="eyebrow mb-8">
          {site.tagline} · Est. Mayfair
        </p>
        <h1 className="font-display display-hero text-balance">
          {lines.map((line, i) => (
            <span key={i} data-hero-line className="block overflow-hidden pb-[0.08em]">
              <span className="inline-block will-change-transform">{line}</span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex max-w-4xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p data-hero-sub className="max-w-md text-lg leading-relaxed text-muted">
            A cinematic house of hair, skin, spa and bridal artistry — where
            science, ritual and emotion are composed into a single, luminous
            experience.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div data-hero-cta>
              <MagneticButton>
                <Link
                  href="/booking"
                  data-cursor="booking"
                  className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm uppercase tracking-widest2 text-bg transition-colors duration-500 hover:bg-fg"
                >
                  Reserve your ritual
                </Link>
              </MagneticButton>
            </div>
            <div data-hero-cta>
              <Link
                href="/services"
                data-cursor="explore"
                className="link-underline text-sm uppercase tracking-widest2 text-fg"
              >
                Explore the house
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="edge absolute inset-x-0 bottom-8 z-10 flex items-end justify-between">
        <div data-hero-meta className="hidden max-w-[12rem] text-xs leading-relaxed text-subtle md:block">
          {site.address}
        </div>
        <div data-hero-meta className="flex items-center gap-3 text-xs uppercase tracking-widest2 text-subtle">
          <span className="h-8 w-px animate-pulse bg-accent/60" />
          Scroll to enter
        </div>
        <div data-hero-meta className="hidden text-right text-xs text-subtle md:block">
          <span className="font-mono">51.5094° N</span>
          <br />
          <span className="font-mono">0.1467° W</span>
        </div>
      </div>
    </section>
  );
}
