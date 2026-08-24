import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { treatmentsByCategory, packages } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";
import { Parallax, ParallaxImage } from "@/components/ui/Parallax";
import FinalCTA from "@/components/sections/FinalCTA";
import { formatPrice, formatDuration } from "@/lib/utils";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "The Spa",
  description: "Rituals for body and breath — warmth, weight and slowness, designed to move you from doing into simply being.",
};

const facilities = [
  { name: "The Thermal Suite", desc: "Steam, sauna and a cold plunge, in sequence." },
  { name: "Private Suites", desc: "Four candlelit rooms for singles and couples." },
  { name: "The Relaxation Garden", desc: "A planted, sunlit space for the slow return." },
  { name: "Tea Ceremony", desc: "A curated infusion to open and close each visit." },
];

export default function SpaPage() {
  const treatments = treatmentsByCategory("spa");
  const spaPackages = packages.filter((p) => p.category === "spa");

  return (
    <>
      {/* Atmospheric centered hero */}
      <section className="theme-dark relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-bg text-center text-fg">
        <ParallaxImage src={img("spa1", 2000)} alt="Candlelit spa" amount={60} sizes="100vw" className="absolute inset-0 h-full w-full" imgClassName="opacity-55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgb(var(--bg))_88%)]" />
        <div className="edge relative z-10 flex flex-col items-center">
          <p className="eyebrow mb-8">The Spa</p>
          <h1 className="font-display display-hero max-w-4xl text-balance">
            <RevealText text="Breathe. Soften. Return." />
          </h1>
          <Reveal delay={0.2} className="mt-10 max-w-lg text-lg leading-relaxed text-muted">
            A suspended hour of warmth and slowness. Here, stillness is the most
            active ingredient of all.
          </Reveal>
        </div>
        <span className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xs uppercase tracking-widest2 text-subtle">
          Descend slowly ↓
        </span>
      </section>

      {/* Slow intro — generous whitespace */}
      <section className="edge py-[clamp(8rem,18vw,16rem)] text-center">
        <RevealText
          as="p"
          text="We do not rush the body. We invite it."
          className="mx-auto block max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] leading-[1.15] text-balance"
        />
      </section>

      {/* The journey — alternating calm rows */}
      <section className="edge flex flex-col gap-[clamp(5rem,10vw,9rem)] pb-section">
        {treatments.map((t, i) => (
          <div
            key={t.id}
            className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <Parallax amount={30}>
              <ImageReveal src={t.image} alt={t.name} className="aspect-[4/3] w-full" sizes="(max-width:1024px) 100vw, 50vw" />
            </Parallax>
            <div className={i % 2 === 1 ? "lg:pr-10" : "lg:pl-10"}>
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">{t.name}</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{t.description}</p>
              <div className="mt-8 flex items-center gap-6">
                <span className="font-display text-2xl text-accent">{formatPrice(t.price)}</span>
                <span className="text-muted">{formatDuration(t.duration)}</span>
                <Link href={`/booking?service=${t.slug}`} data-cursor="booking" className="link-underline text-sm uppercase tracking-widest2">
                  Reserve →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Facilities */}
      <section className="border-t border-fg/10 py-section">
        <div className="edge">
          <p className="eyebrow mb-10">The sanctuary</p>
          <div className="grid gap-px overflow-hidden rounded-[3px] border border-fg/10 bg-fg/10 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.08} className="flex flex-col gap-3 bg-bg p-8">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="font-display text-2xl">{f.name}</h3>
                <p className="text-sm text-muted">{f.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      {spaPackages.length > 0 && (
        <section className="edge py-section">
          <p className="eyebrow mb-8">Spa journeys</p>
          <div className="grid gap-6 md:grid-cols-2">
            {spaPackages.map((p) => (
              <Reveal key={p.id} className="group relative overflow-hidden rounded-[3px]">
                <div className="relative aspect-[16/10]">
                  <Image src={p.image} alt={p.name} fill sizes="50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
                  <h3 className="font-display text-3xl">{p.name}</h3>
                  <p className="mt-2 max-w-sm text-ivory/85">{p.description}</p>
                  <div className="mt-4 flex items-center gap-4">
                    <span className="font-display text-2xl">{formatPrice(p.price)}</span>
                    <Link href="/packages" className="link-underline text-sm uppercase tracking-widest2">View →</Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <FinalCTA
        eyebrow="The Spa"
        title="Your hour is waiting."
        image={img("spa2", 2000)}
        cta={{ label: "Reserve a ritual", href: "/booking?service=signature-massage" }}
      />
    </>
  );
}
