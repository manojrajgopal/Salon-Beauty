import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { experts } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import HorizontalScroll from "@/components/interactions/HorizontalScroll";
import FinalCTA from "@/components/sections/FinalCTA";
import { pad } from "@/lib/utils";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Experts",
  description: "Meet the artists of Maison Luméa — colourists, cutters, dermatologists, therapists and makeup artists at the top of their craft.",
};

export default function TeamPage() {
  return (
    <>
      <section className="edge grid items-end gap-8 pb-16 pt-40 md:pt-48 lg:grid-cols-[1.4fr_1fr]">
        <h1 className="font-display display-hero text-balance">
          <RevealText text="The hands" className="block" />
          <RevealText text="behind the house." className="block text-accent" delay={0.1} />
        </h1>
        <Reveal className="max-w-sm text-lg leading-relaxed text-muted">
          Every artist here was chosen for two things: mastery of their craft, and
          a genuine care for the person in the chair. Scroll to meet them.
        </Reveal>
      </section>

      {/* Horizontal exploration */}
      <section className="py-10">
        <HorizontalScroll>
          {experts.map((e, i) => (
            <Link
              key={e.id}
              href={`/team/${e.slug}`}
              data-cursor="view"
              className="group relative flex w-[80vw] shrink-0 flex-col sm:w-[48vw] lg:w-[34vw]"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-surface">
                <Image src={e.portrait} alt={e.name} fill sizes="48vw" className="object-cover transition-all duration-700 ease-lux grayscale group-hover:scale-105 group-hover:grayscale-0" />
                <span className="absolute left-5 top-5 font-mono text-sm text-ivory/80">{pad(i + 1)}</span>
                <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-charcoal/90 to-transparent p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm text-ivory/85">{e.specialty}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest2 text-ivory/60">{e.experience} years · {e.certifications.length} certifications</p>
                </div>
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <h2 className="font-display text-3xl transition-colors group-hover:text-accent">{e.name}</h2>
                <span className="text-sm text-muted">{e.role}</span>
              </div>
            </Link>
          ))}
        </HorizontalScroll>
      </section>

      {/* Ethos band */}
      <section className="edge py-section text-center">
        <RevealText
          as="p"
          text="Great beauty is a collaboration. We simply bring the craft."
          className="mx-auto block max-w-3xl font-display text-[clamp(1.8rem,4.5vw,3.5rem)] leading-[1.15] text-balance"
        />
      </section>

      <FinalCTA
        eyebrow="Find your artist"
        title="Book with a specialist."
        image={img("interior2", 2000)}
        cta={{ label: "Reserve an appointment", href: "/booking" }}
      />
    </>
  );
}
