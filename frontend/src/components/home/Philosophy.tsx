"use client";

import ImageReveal from "@/components/ui/ImageReveal";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/Parallax";
import { img } from "@/lib/images";

const pillars = [
  { n: "01", t: "Bespoke by default", d: "No two faces, no two heads of hair are alike. Every service begins with a reading, never a formula." },
  { n: "02", t: "Science with soul", d: "Clinical results and sensorial ritual are not opposites. We insist on both, always." },
  { n: "03", t: "Quiet luxury", d: "Understated rooms, unhurried time, and craft you feel rather than see." },
];

export default function Philosophy() {
  return (
    <section className="edge py-section">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative">
          <Parallax amount={40}>
            <ImageReveal
              src={img("beauty1", 1200)}
              alt="A luminous, bare-skin beauty portrait"
              className="aspect-[3/4] w-full"
              sizes="(max-width:1024px) 100vw, 45vw"
            />
          </Parallax>
          <div className="absolute -bottom-8 -right-4 hidden h-40 w-40 rounded-full border border-accent/40 md:block" />
          <div className="absolute -left-6 top-10 hidden h-24 w-24 rounded-full bg-blush/20 blur-2xl md:block" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="eyebrow mb-8">The philosophy</p>
          <RevealText
            as="h2"
            text="We do not chase trends. We reveal what is already there."
            className="font-display display-lg text-balance"
          />
          <Reveal delay={0.15} className="mt-8 max-w-md leading-relaxed text-muted">
            Luméa was founded on a simple conviction: that true beauty is not
            applied but uncovered. Our role is to listen, to refine, and to
            return you to the most luminous version of yourself.
          </Reveal>

          <ul className="mt-14 flex flex-col gap-8">
            {pillars.map((p) => (
              <Reveal key={p.n} as="li" className="flex gap-6">
                <span className="font-mono text-sm text-accent">{p.n}</span>
                <div>
                  <h3 className="font-display text-2xl">{p.t}</h3>
                  <p className="mt-2 max-w-sm text-muted">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
