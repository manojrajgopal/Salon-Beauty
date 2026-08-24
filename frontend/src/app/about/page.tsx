import type { Metadata } from "next";
import Image from "next/image";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Stats from "@/components/ui/Stat";
import Marquee from "@/components/ui/Marquee";
import FinalCTA from "@/components/sections/FinalCTA";
import { Parallax } from "@/components/ui/Parallax";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Maison Luméa is a Mayfair house of hair, skin, spa and bridal artistry — founded on the belief that beauty is not applied, but revealed.",
};

const timeline = [
  { year: "2009", title: "A single chair", text: "Luméa begins as a private colour studio, by referral only." },
  { year: "2014", title: "The house expands", text: "Skin science and spa therapies join under one roof in Mayfair." },
  { year: "2019", title: "The Bridal House", text: "A dedicated atelier for the most important mornings opens its doors." },
  { year: "2026", title: "A living philosophy", text: "Six ateliers, one conviction — beauty composed for the individual." },
];

const values = [
  { t: "Listen first", d: "Every service begins with attention, not assumption." },
  { t: "Refuse the generic", d: "No formulas, no templates — only bespoke." },
  { t: "Craft over speed", d: "We protect the time each result deserves." },
  { t: "Kindness as standard", d: "To your hair, your skin, and to you." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero — asymmetric editorial */}
      <section className="edge pb-24 pt-40 md:pt-48">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-8">The House · Since 2009</p>
            <h1 className="font-display display-hero text-balance">
              <RevealText text="A house built on" className="block" />
              <RevealText text="the art of revealing." className="block text-accent" delay={0.1} />
            </h1>
          </div>
          <Reveal className="lg:col-span-4">
            <p className="max-w-sm text-lg leading-relaxed text-muted">
              We are not in the business of changing people. We are in the quiet,
              patient craft of returning them to themselves — luminous, and
              entirely their own.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Full-bleed image with parallax */}
      <section className="relative h-[70vh] overflow-hidden">
        <Parallax amount={70} className="absolute inset-0">
          <Image src={img("interior2", 2000)} alt="The Luméa house interior" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-charcoal/20" />
      </section>

      {/* Manifesto */}
      <section className="edge py-section">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Our conviction" title="Beauty is a form of listening." index="01" />
          <div className="flex flex-col gap-6 text-lg leading-relaxed text-muted">
            <Reveal>
              <p>
                Maison Luméa began with a single chair and a single idea: that the
                most beautiful results come not from imposing a style, but from
                reading a person. Their bone structure and their bearing. The way
                light falls on their skin. The life they actually live.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Today, six ateliers work under one roof — hair, skin, spa, beauty,
                bridal and wellness — but the philosophy has never changed. We
                listen first. We refuse the generic. And we protect the time that
                true craft requires.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-display text-2xl text-fg">
                The result is not a transformation. It is a homecoming.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee
        items={["Bespoke", "Considered", "Unhurried", "Luminous", "Yours"]}
        className="border-y border-fg/10 py-8 font-display text-4xl text-accent md:text-6xl"
      />

      {/* Stats */}
      <section className="edge py-section">
        <Stats
          items={[
            { value: "17", label: "Years of craft" },
            { value: "6", label: "Specialist ateliers" },
            { value: "40k+", label: "Rituals composed" },
            { value: "4.9", label: "Guest rating" },
          ]}
        />
      </section>

      {/* Timeline */}
      <section className="border-t border-fg/10 py-section">
        <div className="edge">
          <SectionHeading eyebrow="The journey" title="Seventeen years, one belief." className="mb-16" index="02" />
          <div className="grid gap-px overflow-hidden rounded-[3px] border border-fg/10 bg-fg/10 md:grid-cols-4">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08} className="flex flex-col gap-4 bg-bg p-8">
                <span className="font-mono text-sm text-accent">{t.year}</span>
                <h3 className="font-display text-2xl">{t.title}</h3>
                <p className="text-sm text-muted">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values + image */}
      <section className="edge py-section">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="grid grid-cols-2 gap-4">
            <ImageReveal src={img("skin3", 800)} alt="Skin ritual" className="aspect-[3/4]" />
            <ImageReveal src={img("spa3", 800)} alt="Spa detail" className="mt-10 aspect-[3/4]" />
          </div>
          <div>
            <SectionHeading eyebrow="What we hold to" title="Four things we never compromise." className="mb-12" index="03" />
            <div className="grid gap-8 sm:grid-cols-2">
              {values.map((v, i) => (
                <Reveal key={v.t} delay={i * 0.08}>
                  <h3 className="font-display text-2xl text-accent">{v.t}</h3>
                  <p className="mt-2 text-muted">{v.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA
        eyebrow="Come and see"
        title="The house is expecting you."
        image={img("interior3", 2000)}
        cta={{ label: "Book a first visit", href: "/booking" }}
      />
    </>
  );
}
