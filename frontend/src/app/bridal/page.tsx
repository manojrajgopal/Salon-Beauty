import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { packages, testimonials } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageReveal from "@/components/ui/ImageReveal";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import TestimonialSlider from "@/components/interactions/TestimonialSlider";
import { Parallax, ParallaxImage } from "@/components/ui/Parallax";
import FinalCTA from "@/components/sections/FinalCTA";
import { formatPrice } from "@/lib/utils";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Bridal House",
  description: "The day, choreographed. A season of preparation distilled into one luminous morning — trials, timelines and a team that stays until the veil lifts.",
};

const schedule = [
  { step: "8 weeks", title: "The consultation", description: "We meet, gather inspiration, and understand your dress, venue and vision." },
  { step: "4 weeks", title: "The trial", description: "A full hair and makeup rehearsal, photographed in different light, refined until it's yours." },
  { step: "1 week", title: "The prep", description: "Skin, brows and lashes prepared so the morning holds no surprises." },
  { step: "The day", title: "The morning", description: "Your team arrives to you. Calm, choreographed, unhurried — until the veil lifts." },
];

export default function BridalPage() {
  const bridalPackages = packages.filter((p) => p.category === "bridal" || p.category === "signature");
  const bridalTestimonials = testimonials.filter((t) => t.service.toLowerCase().includes("bridal"));

  return (
    <>
      {/* Cinematic full-bleed hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <ParallaxImage src={img("bridal2", 2000)} alt="Bridal beauty" amount={70} priority sizes="100vw" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-charcoal/40" />
        <div className="edge relative z-10 pb-20 text-ivory">
          <p className="eyebrow mb-6 text-accent-soft">Bridal House</p>
          <h1 className="font-display text-[clamp(3rem,10vw,10rem)] leading-[0.9] text-ivory">
            <RevealText text="The most" className="block" />
            <RevealText text="luminous morning." className="block italic" delay={0.1} />
          </h1>
          <Reveal delay={0.3} className="mt-8 max-w-lg text-lg leading-relaxed text-ivory/85">
            A season of preparation distilled into a single, radiant hour. We hold
            the calm so you can hold the moment.
          </Reveal>
        </div>
      </section>

      {/* Editorial statement */}
      <section className="edge py-section text-center">
        <RevealText
          as="p"
          text="You will only be this bride once. Let it be entirely you."
          className="mx-auto block max-w-4xl font-display text-[clamp(2rem,5vw,4rem)] leading-[1.15] text-balance"
        />
      </section>

      {/* Cinematic timeline */}
      <section className="border-y border-fg/10 py-section">
        <div className="edge grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="The countdown" title="Every moment, choreographed." index="01" />
            <p className="mt-6 max-w-sm text-muted">
              From the first consultation to the last touch-up, the entire journey
              is planned so the day itself feels effortless.
            </p>
          </div>
          <ProcessTimeline steps={schedule} />
        </div>
      </section>

      {/* Transformation lookbook */}
      <section className="edge py-section">
        <SectionHeading eyebrow="The lookbook" title="Brides of the house." className="mb-12" index="02" />
        <div className="grid gap-4 md:grid-cols-3">
          <Parallax amount={40} className="md:mt-16">
            <ImageReveal src={img("bridal1", 900)} alt="Bride" className="aspect-[3/4]" />
          </Parallax>
          <ImageReveal src={img("bridalglow", 900)} alt="Bridal glow" className="aspect-[3/4]" />
          <Parallax amount={40} className="md:mt-16">
            <ImageReveal src={img("bridal3", 900)} alt="Bride detail" className="aspect-[3/4]" />
          </Parallax>
        </div>
      </section>

      {/* Packages */}
      <section className="theme-dark bg-bg py-section text-fg">
        <div className="edge">
          <SectionHeading eyebrow="Bridal collections" title="Choose your morning." className="mb-12" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bridalPackages.map((p) => (
              <Reveal key={p.id} className="group relative overflow-hidden rounded-[3px] border border-fg/10">
                <div className="relative aspect-[4/5]">
                  <Image src={p.image} alt={p.name} fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <h3 className="font-display text-2xl">{p.name}</h3>
                  <p className="mt-1 text-sm text-ivory/80">{p.description}</p>
                  <p className="mt-3 font-display text-xl text-accent-soft">{formatPrice(p.price)}</p>
                </div>
                <Link href="/packages" aria-label={p.name} className="absolute inset-0" data-cursor="view" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {bridalTestimonials.length > 0 && (
        <section className="edge py-section">
          <SectionHeading eyebrow="In their words" title="From our brides." className="mb-16" />
          <TestimonialSlider items={bridalTestimonials.length ? bridalTestimonials : testimonials} />
        </section>
      )}

      <FinalCTA
        eyebrow="Bridal House"
        title="Let's begin the countdown."
        image={img("bridal1", 2000)}
        cta={{ label: "Book a bridal consultation", href: "/booking?service=bridal-trial" }}
      />
    </>
  );
}
