import type { Metadata } from "next";
import Link from "next/link";
import { jobOpenings } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { Parallax } from "@/components/ui/Parallax";
import ImageReveal from "@/components/ui/ImageReveal";
import FinalCTA from "@/components/sections/FinalCTA";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Maison Luméa — a house that invests in its artists as deeply as its guests.",
};

const benefits = [
  { t: "Continued education", d: "Funded training, masterclasses and time to attend them." },
  { t: "A fair share", d: "Above-market pay, transparent tips and a profit share for senior artists." },
  { t: "Space to create", d: "Editorial days, portfolio support and creative freedom." },
  { t: "Real wellbeing", d: "Members' rates for you, and a four-day week option for senior staff." },
];

export default function CareersPage() {
  return (
    <>
      <section className="edge grid items-center gap-12 pt-40 md:pt-48 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-8">Careers</p>
          <h1 className="font-display display-hero text-balance">
            <RevealText text="Build your" className="block" />
            <RevealText text="craft here." className="block text-accent" delay={0.1} />
          </h1>
          <Reveal delay={0.2} className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            We invest in our artists as deeply as our guests. If you take your
            craft seriously and your people kindly, you'll feel at home.
          </Reveal>
        </div>
        <Parallax amount={30}>
          <ImageReveal src={img("interior2", 1200)} alt="The team at work" className="aspect-[4/5]" />
        </Parallax>
      </section>

      {/* Benefits */}
      <section className="edge py-section">
        <SectionHeading eyebrow="Why here" title="What we offer our own." className="mb-14" index="01" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.t} delay={i * 0.08} className="flex flex-col gap-3 border-t border-fg/12 pt-5">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <h3 className="font-display text-2xl">{b.t}</h3>
              <p className="text-sm text-muted">{b.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Openings */}
      <section className="border-t border-fg/10 py-section">
        <div className="edge">
          <SectionHeading eyebrow="Open roles" title="Where you might fit." className="mb-12" index="02" />
          <ul className="divide-y divide-fg/10 border-y border-fg/10">
            {jobOpenings.map((job) => (
              <li key={job.id}>
                <Link
                  href={`/contact?role=${encodeURIComponent(job.title)}`}
                  data-cursor="link"
                  className="group grid gap-3 py-8 md:grid-cols-[1.5fr_2fr_auto] md:items-center"
                >
                  <div>
                    <h3 className="font-display text-3xl transition-colors group-hover:text-accent">{job.title}</h3>
                    <p className="mt-1 text-sm text-subtle">{job.team}</p>
                  </div>
                  <p className="max-w-md text-muted">{job.summary}</p>
                  <div className="flex items-center gap-4">
                    <span className="rounded-full border border-fg/15 px-4 py-1.5 text-xs uppercase tracking-widest2 text-muted">{job.type}</span>
                    <span className="text-sm text-accent">Apply →</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA
        eyebrow="Don't see your role?"
        title="Introduce yourself anyway."
        image={img("interior1", 2000)}
        cta={{ label: "Send an introduction", href: "/contact" }}
      />
    </>
  );
}
