import type { Metadata } from "next";
import Link from "next/link";
import { packages } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";
import { Parallax } from "@/components/ui/Parallax";
import FinalCTA from "@/components/sections/FinalCTA";
import { formatPrice, formatDuration } from "@/lib/utils";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Packages",
  description: "Curated journeys at Maison Luméa — multi-service rituals composed to be experienced as one.",
};

export default function PackagesPage() {
  return (
    <>
      <section className="edge grid items-end gap-8 pb-20 pt-40 md:pt-48 lg:grid-cols-[1.4fr_1fr]">
        <h1 className="font-display display-hero text-balance">
          <RevealText text="Curated" className="block" />
          <RevealText text="journeys." className="block text-accent" delay={0.1} />
        </h1>
        <Reveal className="max-w-sm text-lg leading-relaxed text-muted">
          When a single treatment isn't quite enough. Our packages are composed to
          be experienced as one continuous ritual — and priced with love.
        </Reveal>
      </section>

      <section className="edge flex flex-col gap-[clamp(4rem,8vw,7rem)] pb-section">
        {packages.map((p, i) => (
          <div
            key={p.id}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <Parallax amount={30}>
              <ImageReveal src={p.image} alt={p.name} className="aspect-[4/3]" sizes="(max-width:1024px) 100vw, 50vw" />
            </Parallax>
            <div className={i % 2 === 1 ? "lg:pr-8" : "lg:pl-8"}>
              <span className="text-xs uppercase tracking-widest2 text-accent">{p.category}</span>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">{p.name}</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{p.description}</p>
              <ul className="mt-6 flex flex-col gap-2">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex items-center gap-3 text-fg">
                    <span className="text-accent">✦</span>
                    {inc}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <div className="flex items-baseline gap-3">
                  {p.originalPrice && (
                    <span className="text-lg text-subtle line-through">{formatPrice(p.originalPrice)}</span>
                  )}
                  <span className="font-display text-4xl text-accent">{formatPrice(p.price)}</span>
                </div>
                <span className="text-muted">{formatDuration(p.duration)}</span>
                <Link href={`/booking?package=${p.slug}`} data-cursor="booking" className="rounded-full bg-fg px-6 py-3 text-xs uppercase tracking-widest2 text-bg transition-colors hover:bg-accent">
                  Reserve
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      <FinalCTA
        eyebrow="Something bespoke?"
        title="We compose private journeys too."
        image={img("interior1", 2000)}
        cta={{ label: "Enquire with the concierge", href: "/contact" }}
      />
    </>
  );
}
