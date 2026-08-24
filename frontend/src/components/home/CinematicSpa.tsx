"use client";

import Link from "next/link";
import { ParallaxImage } from "@/components/ui/Parallax";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import { img } from "@/lib/images";

const rituals = [
  { time: "00:00", label: "Arrival & foot ritual" },
  { time: "00:15", label: "Breath & attunement" },
  { time: "00:30", label: "Bespoke bodywork" },
  { time: "01:20", label: "Grounding & slow return" },
];

export default function CinematicSpa() {
  return (
    <section className="theme-dark relative overflow-hidden bg-bg text-fg">
      <ParallaxImage
        src={img("spa1", 2000)}
        alt="A candlelit spa suite bathed in warm light"
        amount={90}
        sizes="100vw"
        className="absolute inset-0 h-full w-full"
        imgClassName="opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/40 to-bg/90" />

      <div className="edge relative z-10 grid gap-16 py-section lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow mb-8">The Spa · A suspended hour</p>
          <RevealText
            as="h2"
            text="An hour outside of time."
            className="font-display display-xl text-balance"
          />
          <Reveal delay={0.15} className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Warmth, weight and slowness. Our signature journey is choreographed
            to move you from doing into simply being — a ritual for the body and
            the breath.
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <Link
              href="/spa"
              data-cursor="explore"
              className="link-underline text-sm uppercase tracking-widest2 text-accent"
            >
              Enter the spa →
            </Link>
          </Reveal>
        </div>

        {/* Vertical timeline */}
        <Reveal className="lg:pb-4">
          <p className="mb-6 text-xs uppercase tracking-widest2 text-subtle">
            The signature journey
          </p>
          <ul className="flex flex-col">
            {rituals.map((r, i) => (
              <li
                key={r.time}
                className="group flex items-center gap-6 border-t border-fg/15 py-5 last:border-b"
              >
                <span className="font-mono text-sm text-accent tabular-nums">{r.time}</span>
                <span className="h-px flex-1 origin-left scale-x-0 bg-fg/20 transition-transform duration-700 ease-lux group-hover:scale-x-100" />
                <span className="text-right text-lg text-fg">{r.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
