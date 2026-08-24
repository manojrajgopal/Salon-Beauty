import type { Metadata } from "next";
import Image from "next/image";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";
import { Parallax, ParallaxImage } from "@/components/ui/Parallax";
import FinalCTA from "@/components/sections/FinalCTA";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "The seasonal Maison Luméa lookbook — an editorial study of colour, light and form.",
};

const spreads = [
  {
    n: "I",
    title: "Molten",
    subtitle: "Copper & candlelight",
    text: "A study in warmth — colour that catches every flame in the room.",
    image: img("hair1", 1600),
  },
  {
    n: "II",
    title: "Bare",
    subtitle: "The unadorned face",
    text: "Skin as the only statement. Luminous, honest, and entirely alive.",
    image: img("beauty1", 1600),
  },
  {
    n: "III",
    title: "Veiled",
    subtitle: "Bridal, reimagined",
    text: "Softness with a spine. The modern bride, unhurried and undeniably herself.",
    image: img("bridal3", 1600),
  },
  {
    n: "IV",
    title: "Still",
    subtitle: "The quiet hour",
    text: "Where the spa exhales. A meditation on warmth, weight and slowness.",
    image: img("spa1", 1600),
  },
];

export default function LookbookPage() {
  return (
    <>
      {/* Cover */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <ParallaxImage src={img("editorial2", 2000)} alt="Lookbook cover" amount={60} priority sizes="100vw" className="absolute inset-0 h-full w-full" imgClassName="opacity-90" />
        <div className="absolute inset-0 bg-charcoal/35" />
        <div className="relative z-10 text-center text-ivory">
          <p className="eyebrow mb-6 text-ivory/80">Volume 04 · The Season</p>
          <h1 className="font-display text-[clamp(3.5rem,14vw,13rem)] leading-none">
            <RevealText text="Lookbook" />
          </h1>
          <p className="mt-6 text-sm uppercase tracking-widest2 text-ivory/70">
            An editorial by Maison Luméa
          </p>
        </div>
      </section>

      {/* Spreads */}
      {spreads.map((s, i) => (
        <section key={s.n} className="edge py-section">
          <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Parallax amount={40}>
              <ImageReveal src={s.image} alt={s.title} className="aspect-[4/5]" sizes="(max-width:1024px) 100vw, 50vw" />
            </Parallax>
            <div className={i % 2 === 1 ? "lg:pr-8" : "lg:pl-8"}>
              <span className="font-display text-8xl text-accent/30 md:text-9xl">{s.n}</span>
              <p className="mt-4 text-xs uppercase tracking-widest2 text-subtle">{s.subtitle}</p>
              <h2 className="mt-2 font-display text-6xl md:text-8xl">
                <RevealText text={s.title} />
              </h2>
              <Reveal delay={0.15} className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
                {s.text}
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {/* Full bleed closer */}
      <section className="relative h-[60vh] overflow-hidden">
        <Image src={img("editorial3", 2000)} alt="Editorial closing" fill sizes="100vw" className="object-cover" />
      </section>

      <FinalCTA
        eyebrow="The season is yours"
        title="Wear the story."
        image={img("editorial1", 2000)}
        cta={{ label: "Book your look", href: "/booking" }}
      />
    </>
  );
}
