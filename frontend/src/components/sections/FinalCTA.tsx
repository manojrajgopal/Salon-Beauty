"use client";

import Link from "next/link";
import { ParallaxImage } from "@/components/ui/Parallax";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

interface FinalCTAProps {
  eyebrow?: string;
  title?: string;
  image?: string;
  cta?: { label: string; href: string };
}

export default function FinalCTA({
  eyebrow = "The invitation",
  title = "Your next chapter begins here.",
  image = img("interior1", 2000),
  cta = { label: "Reserve your appointment", href: "/booking" },
}: FinalCTAProps) {
  return (
    <section className="theme-dark relative flex min-h-[90svh] items-center overflow-hidden bg-bg text-fg">
      <ParallaxImage
        src={image}
        alt="A warm, atmospheric salon interior"
        amount={90}
        sizes="100vw"
        className="absolute inset-0 h-full w-full"
        imgClassName="opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/80" />

      <div className="edge relative z-10 flex flex-col items-center py-section text-center">
        <p className="eyebrow mb-8">{eyebrow}</p>
        <RevealText
          as="h2"
          text={title}
          className="font-display display-hero max-w-5xl text-balance"
        />
        <Reveal delay={0.2} className="mt-12">
          <MagneticButton>
            <Link
              href={cta.href}
              data-cursor="booking"
              className="inline-flex items-center gap-3 rounded-full bg-accent px-10 py-5 text-sm uppercase tracking-widest2 text-bg transition-colors duration-500 hover:bg-fg"
            >
              {cta.label}
            </Link>
          </MagneticButton>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted">
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline">
            {site.phone}
          </a>
          <span className="hidden md:block">·</span>
          <span>{site.address}</span>
        </Reveal>
      </div>
    </section>
  );
}
