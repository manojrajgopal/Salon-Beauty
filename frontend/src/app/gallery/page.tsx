import type { Metadata } from "next";
import RevealText from "@/components/ui/RevealText";
import Gallery from "@/components/gallery/Gallery";
import FinalCTA from "@/components/sections/FinalCTA";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery",
  description: "An immersive gallery of Maison Luméa's work — hair, skin, spa, beauty and bridal, captured in light.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="edge pb-12 pt-40 md:pt-48">
        <p className="eyebrow mb-8">The gallery</p>
        <h1 className="font-display display-xl max-w-4xl text-balance">
          <RevealText text="The work," className="block" />
          <RevealText text="in light." className="block text-accent" delay={0.1} />
        </h1>
      </section>

      <section className="edge pb-section">
        <Gallery />
      </section>

      <FinalCTA
        eyebrow="Inspired?"
        title="Let's create yours."
        image={img("editorial1", 2000)}
        cta={{ label: "Book an appointment", href: "/booking" }}
      />
    </>
  );
}
