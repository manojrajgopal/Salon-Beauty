import type { Metadata } from "next";
import Link from "next/link";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import FaqExplorer from "@/components/faq/FaqExplorer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to the questions our guests ask most — booking, visits, membership and products.",
};

export default function FaqPage() {
  return (
    <>
      <section className="edge grid items-end gap-8 pb-16 pt-40 md:pt-48 lg:grid-cols-[1.4fr_1fr]">
        <h1 className="font-display display-xl max-w-3xl text-balance">
          <RevealText text="Questions," className="block" />
          <RevealText text="answered." className="block text-accent" delay={0.1} />
        </h1>
        <Reveal className="max-w-sm text-muted">
          Can't find what you're looking for? The concierge is a call or message
          away, always.
        </Reveal>
      </section>

      <section className="edge pb-section">
        <FaqExplorer />
      </section>

      <section className="border-t border-fg/10 py-section">
        <div className="edge flex flex-col items-center gap-5 text-center">
          <p className="eyebrow">Still curious?</p>
          <h2 className="font-display display-md max-w-xl text-balance">We're happy to help directly.</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/contact" className="link-underline text-sm uppercase tracking-widest2 text-accent">Contact us →</Link>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline text-sm uppercase tracking-widest2">{site.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
