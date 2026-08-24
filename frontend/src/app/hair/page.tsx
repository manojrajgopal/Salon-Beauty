import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { treatmentsByCategory, experts, getCategory } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageReveal from "@/components/ui/ImageReveal";
import HorizontalScroll from "@/components/interactions/HorizontalScroll";
import BeforeAfter from "@/components/interactions/BeforeAfter";
import Marquee from "@/components/ui/Marquee";
import FinalCTA from "@/components/sections/FinalCTA";
import { formatPrice, formatDuration } from "@/lib/utils";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Hair Atelier",
  description: "Cut, colour and couture styling — hair composed like fabric, tailored to bone structure, movement and light.",
};

const looks = [
  { title: "The Copper Study", img: img("hair1", 1000) },
  { title: "Liquid Noir", img: img("hair3", 1000) },
  { title: "Sunlit Balayage", img: img("hair2", 1000) },
  { title: "The Sculpted Bob", img: img("hairstyle", 1000) },
  { title: "Soft Architecture", img: img("hair4", 1000) },
];

export default function HairPage() {
  const cat = getCategory("hair")!;
  const treatments = treatmentsByCategory("hair");
  const stylists = experts.filter((e) => e.focus.includes("hair"));

  return (
    <>
      {/* Editorial split hero */}
      <section className="edge grid min-h-[92svh] items-center gap-10 pt-32 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-8">Hair Atelier — No. 01</p>
          <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.86] tracking-tightest">
            <RevealText text="Hair as" className="block" />
            <RevealText text="couture." className="block italic text-accent" delay={0.1} />
          </h1>
          <Reveal delay={0.2} className="mt-10 max-w-md text-lg leading-relaxed text-muted">
            {cat.description}
          </Reveal>
          <Reveal delay={0.3} className="mt-8 flex gap-6 text-sm uppercase tracking-widest2">
            <Link href="/booking?service=signature-colour" className="link-underline text-accent">
              Book colour →
            </Link>
            <Link href="/booking?service=precision-cut" className="link-underline">
              Book a cut →
            </Link>
          </Reveal>
        </div>
        <Reveal variant="scale" className="relative aspect-[3/4] overflow-hidden rounded-[3px]">
          <Image src={img("hair2", 1400)} alt="Editorial hair" fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </Reveal>
      </section>

      <Marquee
        items={["Colour", "Cut", "Gloss", "Balayage", "Styling", "Extensions"]}
        className="border-y border-fg/10 py-6 font-display text-4xl md:text-6xl"
        reverse
      />

      {/* Horizontal lookbook */}
      <section className="py-section">
        <div className="edge mb-12">
          <SectionHeading eyebrow="The lookbook" title="Scroll the season." index="02" />
        </div>
        <HorizontalScroll>
          {looks.map((look, i) => (
            <figure key={look.title} className="relative w-[75vw] shrink-0 sm:w-[46vw] lg:w-[32vw]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-surface">
                <Image src={look.img} alt={look.title} fill sizes="46vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between">
                <span className="font-display text-2xl">{look.title}</span>
                <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          ))}
        </HorizontalScroll>
      </section>

      {/* Services — editorial list */}
      <section className="edge border-t border-fg/10 py-section">
        <SectionHeading eyebrow="The work" title="What we compose." className="mb-14" index="03" />
        <ul className="divide-y divide-fg/10 border-y border-fg/10">
          {treatments.map((t) => (
            <li key={t.id}>
              <Link
                href={`/services/${t.slug}`}
                data-cursor="view"
                className="group grid items-center gap-4 py-8 md:grid-cols-[1fr_2fr_auto_auto]"
              >
                <span className="font-display text-3xl transition-colors group-hover:text-accent">{t.name}</span>
                <span className="max-w-md text-muted">{t.shortDescription}</span>
                <span className="text-sm text-subtle">{formatDuration(t.duration)}</span>
                <span className="font-display text-2xl text-accent">{formatPrice(t.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Before / after */}
      <section className="edge pb-section">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
          <SectionHeading eyebrow="Proof" title="The Luméa effect." intro="Drag to witness a real colour transformation." />
          <BeforeAfter before={img("hairstyle", 1200)} after={img("hair1", 1200)} beforeLabel="Before" afterLabel="After" />
        </div>
      </section>

      {/* Stylists */}
      <section className="theme-dark bg-bg py-section text-fg">
        <div className="edge">
          <SectionHeading eyebrow="The artists" title="Your stylists." className="mb-12" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {stylists.map((s) => (
              <Link key={s.id} href={`/team/${s.slug}`} data-cursor="view" className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
                  <Image src={s.image} alt={s.name} fill sizes="33vw" className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0" />
                </div>
                <h3 className="mt-4 font-display text-2xl group-hover:text-accent">{s.name}</h3>
                <p className="text-sm text-muted">{s.specialty}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        eyebrow="Hair Atelier"
        title="Ready for a colour that's yours alone?"
        image={img("hair3", 2000)}
        cta={{ label: "Book the atelier", href: "/booking?service=signature-colour" }}
      />
    </>
  );
}
