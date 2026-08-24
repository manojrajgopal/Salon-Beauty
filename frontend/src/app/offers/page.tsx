import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { offers } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import FinalCTA from "@/components/sections/FinalCTA";
import { formatDate } from "@/lib/utils";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Offers",
  description: "Seasonal invitations from Maison Luméa — considered offers on the rituals you love.",
};

export default function OffersPage() {
  const [featured, ...rest] = offers;
  return (
    <>
      <section className="edge pb-12 pt-40 md:pt-48">
        <p className="eyebrow mb-8">Seasonal invitations</p>
        <h1 className="font-display display-xl max-w-3xl text-balance">
          <RevealText text="Reasons to" className="block" />
          <RevealText text="say yes." className="block text-accent" delay={0.1} />
        </h1>
      </section>

      {/* Featured offer */}
      <section className="edge pb-8">
        <Reveal className="group relative overflow-hidden rounded-[3px]">
          <div className="relative aspect-[16/10] md:aspect-[21/9]">
            <Image src={featured.image} alt={featured.title} fill priority sizes="100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-8 text-ivory md:p-14">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-accent px-4 py-1.5 text-[10px] uppercase tracking-widest2 text-bg">{featured.tag}</span>
              <span className="text-sm text-ivory/70">Until {formatDate(featured.validUntil)}</span>
            </div>
            <h2 className="mt-5 font-display text-4xl md:text-6xl">{featured.title}</h2>
            <p className="mt-3 max-w-xl text-ivory/85">{featured.description}</p>
            <div className="mt-6 flex items-center gap-6">
              <span className="font-display text-3xl text-accent-soft">{featured.discount}</span>
              <Link href="/booking" data-cursor="booking" className="link-underline text-sm uppercase tracking-widest2">
                Claim offer →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Rest */}
      <section className="edge pb-section">
        <div className="grid gap-6 md:grid-cols-3">
          {rest.map((o, i) => (
            <Reveal key={o.id} delay={i * 0.08} className="group flex flex-col rounded-[3px] border border-fg/10 p-8 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest2 text-accent">{o.tag}</span>
                <span className="font-display text-2xl text-accent">{o.discount}</span>
              </div>
              <h3 className="mt-6 font-display text-3xl">{o.title}</h3>
              <p className="mt-3 flex-1 text-muted">{o.description}</p>
              <div className="mt-8 flex items-center justify-between border-t border-fg/10 pt-5 text-sm">
                <span className="text-subtle">Until {formatDate(o.validUntil)}</span>
                <Link href="/booking" data-cursor="booking" className="link-underline uppercase tracking-widest2 text-accent">Claim →</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA
        eyebrow="More to come"
        title="Join the list for first access."
        image={img("spa3", 2000)}
        cta={{ label: "Book now", href: "/booking" }}
      />
    </>
  );
}
