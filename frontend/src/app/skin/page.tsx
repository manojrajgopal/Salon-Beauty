import type { Metadata } from "next";
import Image from "next/image";
import { expertById } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SkinConcerns from "@/components/skin/SkinConcerns";
import Stats from "@/components/ui/Stat";
import FinalCTA from "@/components/sections/FinalCTA";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Skin Science",
  description: "Clinical-luxury facial artistry — dermatological precision meets ritual, backed by diagnostics and measurable results.",
};

const method = [
  { n: "01", t: "Diagnose", d: "Digital imaging reads hydration, texture, pigment and pore health beneath the surface." },
  { n: "02", t: "Protocol", d: "A protocol is composed from clinically-proven actives, matched to your skin's real needs." },
  { n: "03", t: "Deliver", d: "LED, resurfacing and lymphatic work applied by a trained aesthetician." },
  { n: "04", t: "Sustain", d: "A precise home-care prescription so results compound between visits." },
];

export default function SkinPage() {
  const doctor = expertById("e-dr-hana");
  return (
    <>
      {/* Clean clinical hero */}
      <section className="edge grid min-h-[88svh] items-center gap-12 pt-32 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <p className="eyebrow">Skin Science</p>
          </div>
          <h1 className="font-display display-hero text-balance">
            <RevealText text="Skin, read" className="block" />
            <RevealText text="like data." className="block" delay={0.1} />
          </h1>
          <Reveal delay={0.2} className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Where dermatological precision meets ritual. Every facial begins with
            diagnostics and ends with a measurable result — not a promise, but a
            protocol.
          </Reveal>
        </div>
        <Reveal variant="scale" className="relative aspect-square overflow-hidden rounded-full">
          <Image src={img("skin1", 1200)} alt="Luminous skin" fill priority sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
        </Reveal>
      </section>

      {/* Method — precise grid */}
      <section className="border-y border-fg/10 py-section">
        <div className="edge">
          <SectionHeading eyebrow="The method" title="Four steps, measurable results." className="mb-14" index="01" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {method.map((m, i) => (
              <Reveal key={m.n} delay={i * 0.08} className="flex flex-col gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 font-mono text-accent">
                  {m.n}
                </div>
                <h3 className="font-display text-2xl">{m.t}</h3>
                <p className="text-sm leading-relaxed text-muted">{m.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Concern matcher */}
      <section className="edge py-section">
        <SectionHeading eyebrow="Diagnostics" title="Start with your concern." className="mb-14" index="02" />
        <SkinConcerns />
      </section>

      {/* Stats band */}
      <section className="theme-dark bg-bg py-section text-fg">
        <div className="edge">
          <Stats
            dark
            items={[
              { value: "98%", label: "Saw visible glow" },
              { value: "12", label: "Clinical actives" },
              { value: "3D", label: "Skin imaging" },
              { value: "0", label: "Guesswork" },
            ]}
          />
        </div>
      </section>

      {/* Expert word */}
      {doctor && (
        <section className="edge py-section">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
            <Reveal variant="scale" className="relative aspect-[3/4] overflow-hidden rounded-[3px]">
              <Image src={doctor.portrait} alt={doctor.name} fill sizes="40vw" className="object-cover" />
            </Reveal>
            <div>
              <p className="eyebrow mb-6">The science, in her words</p>
              <blockquote className="font-display text-3xl leading-tight text-balance md:text-4xl">
                “{doctor.bio}”
              </blockquote>
              <p className="mt-8 text-muted">
                {doctor.name} — {doctor.role}
              </p>
            </div>
          </div>
        </section>
      )}

      <FinalCTA
        eyebrow="Skin Science"
        title="See what your skin could become."
        image={img("skin2", 2000)}
        cta={{ label: "Book a diagnostic facial", href: "/booking?service=glow-facial" }}
      />
    </>
  );
}
