import type { Metadata } from "next";
import Link from "next/link";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import PricingTable from "@/components/sections/PricingTable";
import Button from "@/components/ui/Button";
import FinalCTA from "@/components/sections/FinalCTA";
import { packages } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every service and rate at Maison Luméa — transparent, considered, and always inclusive of a bespoke consultation.",
};

export default function PricingPage() {
  const recommended = packages[0];
  return (
    <>
      <section className="edge grid items-end gap-8 pb-16 pt-40 md:pt-48 lg:grid-cols-[1.4fr_1fr]">
        <h1 className="font-display display-xl max-w-3xl text-balance">
          <RevealText text="Transparent," className="block" />
          <RevealText text="always." className="block text-accent" delay={0.1} />
        </h1>
        <Reveal className="max-w-sm text-muted">
          Every price includes a bespoke consultation. Members enjoy preferred
          rates across the entire house.
        </Reveal>
      </section>

      {/* Recommended package strip */}
      <section className="edge pb-16">
        <Reveal className="grid items-center gap-8 rounded-[3px] border border-accent/40 bg-accent/[0.05] p-8 md:grid-cols-[auto_1fr_auto]">
          <span className="rounded-full bg-accent px-4 py-1.5 text-[10px] uppercase tracking-widest2 text-bg">Best value</span>
          <div>
            <h2 className="font-display text-3xl">{recommended.name}</h2>
            <p className="mt-1 text-muted">{recommended.description}</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              {recommended.originalPrice && (
                <span className="block text-sm text-subtle line-through">{formatPrice(recommended.originalPrice)}</span>
              )}
              <span className="font-display text-3xl text-accent">{formatPrice(recommended.price)}</span>
            </div>
            <Button href="/packages" variant="outline" size="sm" magnetic={false}>
              View
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="edge pb-section">
        <PricingTable />
      </section>

      {/* Membership nudge */}
      <section className="border-t border-fg/10 py-section">
        <div className="edge flex flex-col items-center gap-6 text-center">
          <p className="eyebrow">A gentler way to pay</p>
          <h2 className="font-display display-md max-w-2xl text-balance">
            Members save up to 25% across the house.
          </h2>
          <Link href="/membership" className="link-underline text-sm uppercase tracking-widest2 text-accent">
            Explore membership →
          </Link>
        </div>
      </section>

      <FinalCTA
        eyebrow="Questions on pricing?"
        title="We're happy to advise."
        image={img("interior3", 2000)}
        cta={{ label: "Contact the concierge", href: "/contact" }}
      />
    </>
  );
}
