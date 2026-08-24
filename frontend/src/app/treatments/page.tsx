import type { Metadata } from "next";
import RevealText from "@/components/ui/RevealText";
import TreatmentsGrid from "@/components/services/TreatmentsGrid";
import FinalCTA from "@/components/sections/FinalCTA";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Treatments",
  description: "The complete index of Maison Luméa treatments — filter by atelier, price and duration.",
};

export default function TreatmentsPage() {
  return (
    <>
      <section className="edge pb-8 pt-40 md:pt-48">
        <p className="eyebrow mb-8">The index</p>
        <h1 className="font-display display-xl max-w-4xl text-balance">
          <RevealText text="Every treatment," className="block" />
          <RevealText text="in one place." className="block text-accent" delay={0.1} />
        </h1>
      </section>

      <section className="edge pb-section">
        <TreatmentsGrid />
      </section>

      <FinalCTA
        eyebrow="Curated for you"
        title="Prefer a journey over a single treatment?"
        image={img("spa2", 2000)}
        cta={{ label: "Explore packages", href: "/packages" }}
      />
    </>
  );
}
