import type { Metadata } from "next";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import ServiceExplorer from "@/components/services/ServiceExplorer";
import FinalCTA from "@/components/sections/FinalCTA";
import { treatments } from "@/lib/data";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore every experience at Maison Luméa — hair, skin, spa, beauty, bridal and wellness, composed around you.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="edge pb-16 pt-40 md:pt-48">
        <div className="flex flex-col gap-8">
          <p className="eyebrow">Explore the house</p>
          <h1 className="font-display display-xl max-w-4xl text-balance">
            <RevealText text="Every experience," className="block" />
            <RevealText text="composed for you." className="block" delay={0.1} />
          </h1>
          <Reveal delay={0.2} className="flex flex-wrap items-center gap-x-10 gap-y-3 text-sm text-muted">
            <span>{treatments.length} signature treatments</span>
            <span className="hidden h-4 w-px bg-fg/20 sm:block" />
            <span>6 specialist ateliers</span>
            <span className="hidden h-4 w-px bg-fg/20 sm:block" />
            <span>Bespoke consultations included</span>
          </Reveal>
        </div>
      </section>

      <section className="edge pb-section">
        <ServiceExplorer />
      </section>

      <FinalCTA
        eyebrow="Not sure where to begin?"
        title="Let us compose it with you."
        image={img("interior1", 2000)}
        cta={{ label: "Book a consultation", href: "/booking" }}
      />
    </>
  );
}
