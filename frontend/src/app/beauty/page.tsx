import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { treatmentsByCategory, expertById } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageReveal from "@/components/ui/ImageReveal";
import { Parallax } from "@/components/ui/Parallax";
import FinalCTA from "@/components/sections/FinalCTA";
import { formatPrice, formatDuration } from "@/lib/utils";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Beauty Studio",
  description: "Makeup, lash and brow design — editorial artistry made wearable, composed for your face, not a formula.",
};

const looks = [
  { t: "The Clean Luminous", img: img("beauty1", 900), span: "row-span-2" },
  { t: "Editorial Kohl", img: img("makeup1", 900), span: "" },
  { t: "Soft Bloom Lip", img: img("lips", 900), span: "" },
  { t: "Wide-Awake Frame", img: img("beauty2", 900), span: "row-span-2" },
  { t: "Runway Ready", img: img("makeup2", 900), span: "" },
];

export default function BeautyPage() {
  const treatments = treatmentsByCategory("beauty");
  const artist = expertById("e-yuki");

  return (
    <>
      {/* Overlapping type + image hero */}
      <section className="edge relative pt-40 md:pt-52">
        <h1 className="relative z-10 font-display text-[clamp(3rem,13vw,12rem)] leading-[0.82] tracking-tightest">
          <RevealText text="Beauty" className="block" />
          <span className="block pl-[15vw]">
            <RevealText text="studio" className="italic text-accent" delay={0.1} />
          </span>
        </h1>
        <div className="mt-[-6vw] flex flex-col items-end gap-8">
          <Reveal variant="scale" className="relative aspect-[4/5] w-[70%] overflow-hidden rounded-[3px] sm:w-[45%]">
            <Image src={img("makeup1", 1200)} alt="Editorial makeup" fill priority sizes="45vw" className="object-cover" />
          </Reveal>
          <Reveal className="max-w-md text-lg leading-relaxed text-muted">
            Editorial artistry made wearable. From barely-there luminosity to full
            couture — beauty composed for your face, and the light you'll live in.
          </Reveal>
        </div>
      </section>

      {/* Look collage */}
      <section className="edge py-section">
        <SectionHeading eyebrow="The looks" title="A language of faces." className="mb-12" index="01" />
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[260px]">
          {looks.map((l) => (
            <figure key={l.t} className={`group relative overflow-hidden rounded-[2px] bg-surface ${l.span}`}>
              <Image src={l.img} alt={l.t} fill sizes="25vw" className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-charcoal/80 to-transparent p-4 text-sm text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {l.t}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-fg/10 py-section">
        <div className="edge grid gap-10 lg:grid-cols-2">
          {treatments.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08} className="group flex flex-col gap-5 rounded-[3px] border border-fg/10 p-8 transition-colors hover:border-accent/40">
              <div className="flex items-start justify-between">
                <h3 className="font-display text-3xl group-hover:text-accent">{t.name}</h3>
                <span className="font-display text-2xl text-accent">{formatPrice(t.price)}</span>
              </div>
              <p className="text-muted">{t.description}</p>
              <div className="mt-auto flex items-center gap-6 pt-4 text-sm">
                <span className="text-subtle">{formatDuration(t.duration)}</span>
                <Link href={`/booking?service=${t.slug}`} data-cursor="booking" className="link-underline uppercase tracking-widest2 text-accent">
                  Book →
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Artist */}
      {artist && (
        <section className="edge pb-section">
          <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="eyebrow mb-6">Lead artist</p>
              <h2 className="font-display display-md">{artist.name}</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{artist.bio}</p>
              <p className="mt-6 font-display text-2xl text-accent">“{artist.philosophy}”</p>
            </div>
            <Parallax amount={30}>
              <ImageReveal src={artist.portrait} alt={artist.name} className="aspect-[3/4]" />
            </Parallax>
          </div>
        </section>
      )}

      <FinalCTA
        eyebrow="Beauty Studio"
        title="For the night that deserves it."
        image={img("makeup2", 2000)}
        cta={{ label: "Book a look", href: "/booking?service=couture-makeup" }}
      />
    </>
  );
}
