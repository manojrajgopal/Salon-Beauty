import type { Metadata } from "next";
import Image from "next/image";
import { testimonials } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import TestimonialSlider from "@/components/interactions/TestimonialSlider";
import Stats from "@/components/ui/Stat";
import FinalCTA from "@/components/sections/FinalCTA";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "The words of those who return. Real voices from the guests of Maison Luméa.",
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="edge pb-16 pt-40 md:pt-48">
        <p className="eyebrow mb-8">In their words</p>
        <h1 className="font-display display-xl max-w-4xl text-balance">
          <RevealText text="The people we" className="block" />
          <RevealText text="return to ourselves." className="block text-accent" delay={0.1} />
        </h1>
      </section>

      {/* Featured slider */}
      <section className="border-y border-fg/10 bg-bg-elevated py-section">
        <div className="edge">
          <TestimonialSlider items={testimonials} />
        </div>
      </section>

      {/* Stats */}
      <section className="edge py-section">
        <Stats
          items={[
            { value: "4.9", label: "Average rating" },
            { value: "2,400+", label: "Five-star reviews" },
            { value: "87%", label: "Return within a year" },
            { value: "17", label: "Years of trust" },
          ]}
        />
      </section>

      {/* Quote wall */}
      <section className="edge pb-section">
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {[...testimonials, ...testimonials].map((t, i) => (
            <Reveal key={`${t.id}-${i}`} className="break-inside-avoid rounded-[3px] border border-fg/10 p-8">
              <div className="mb-4 flex gap-1 text-accent" aria-hidden>
                {Array.from({ length: t.rating }).map((_, s) => (
                  <span key={s}>✦</span>
                ))}
              </div>
              <blockquote className="font-display text-2xl leading-snug text-balance">“{t.quote}”</blockquote>
              <div className="mt-6 flex items-center gap-3">
                <span className="relative h-10 w-10 overflow-hidden rounded-full bg-surface">
                  <Image src={t.portrait} alt={t.name} fill sizes="40px" className="object-cover" />
                </span>
                <span>
                  <span className="block text-sm font-medium">{t.name}</span>
                  <span className="block text-xs text-subtle">{t.service}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA
        eyebrow="Your turn"
        title="Come write your own."
        image={img("interior3", 2000)}
        cta={{ label: "Book an appointment", href: "/booking" }}
      />
    </>
  );
}
