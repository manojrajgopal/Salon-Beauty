import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  getTreatment,
  treatments,
  expertById,
  treatmentsByCategory,
  faqs,
} from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageReveal from "@/components/ui/ImageReveal";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import TreatmentCard from "@/components/ui/TreatmentCard";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import { Parallax } from "@/components/ui/Parallax";
import { formatPrice, formatDuration } from "@/lib/utils";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) return { title: "Treatment" };
  return { title: t.name, description: t.shortDescription };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();

  const expert = expertById(t.expertId);
  const related = treatmentsByCategory(t.category)
    .filter((r) => r.id !== t.id)
    .slice(0, 4);
  const serviceFaqs = faqs.slice(0, 4).map((f) => ({ q: f.question, a: f.answer }));

  return (
    <>
      {/* Cinematic hero */}
      <section className="relative flex min-h-[92svh] items-end overflow-hidden">
        <Parallax amount={80} className="absolute inset-0">
          <Image src={t.image} alt={t.name} fill priority sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-charcoal/30" />
        <div className="edge relative z-10 pb-16 text-ivory">
          <Link href="/services" className="link-underline mb-8 inline-block text-sm uppercase tracking-widest2 text-ivory/80">
            ← All services
          </Link>
          <p className="eyebrow mb-5 text-accent-soft">{t.category} atelier</p>
          <h1 className="font-display display-hero max-w-4xl text-balance text-ivory">
            <RevealText text={t.name} />
          </h1>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-ivory/90">
            <span className="font-display text-2xl">{formatPrice(t.price)}</span>
            <span className="h-8 w-px bg-ivory/30" />
            <span className="self-center">{formatDuration(t.duration)}</span>
            {expert && (
              <>
                <span className="h-8 w-px bg-ivory/30" />
                <span className="self-center">with {expert.name}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="edge py-section">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow="The experience" title="What to expect." index="01" />
          <div className="flex flex-col gap-8">
            <Reveal>
              <p className="font-display text-2xl leading-relaxed text-fg md:text-3xl">
                {t.description}
              </p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {t.benefits.map((b, i) => (
                <Reveal key={b} delay={i * 0.06} className="flex items-start gap-3 border-t border-fg/10 pt-4">
                  <span className="text-accent">✦</span>
                  <span className="text-muted">{b}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      {t.gallery.length > 0 && (
        <section className="edge grid gap-4 pb-section md:grid-cols-3">
          {t.gallery.slice(0, 3).map((g, i) => (
            <ImageReveal key={i} src={g} alt={`${t.name} detail ${i + 1}`} className="aspect-[3/4]" />
          ))}
        </section>
      )}

      {/* Process timeline */}
      <section className="border-t border-fg/10 py-section">
        <div className="edge grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="The ritual" title="How it unfolds." index="02" />
          </div>
          <ProcessTimeline steps={t.process} />
        </div>
      </section>

      {/* Expert recommendation */}
      {expert && (
        <section className="theme-dark bg-bg py-section text-fg">
          <div className="edge grid items-center gap-12 lg:grid-cols-[0.6fr_1fr]">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-[3px] bg-surface">
              <Image src={expert.portrait} alt={expert.name} fill sizes="320px" className="object-cover" />
            </div>
            <div>
              <p className="eyebrow mb-6">Your expert</p>
              <h2 className="font-display display-md">{expert.name}</h2>
              <p className="mt-2 text-muted">{expert.role} · {expert.experience} years</p>
              <p className="mt-8 font-display text-2xl leading-relaxed text-balance">
                “{expert.philosophy}”
              </p>
              <div className="mt-8">
                <Button href={`/team/${expert.slug}`} variant="outline" size="sm">
                  View profile
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ + booking */}
      <section className="edge py-section">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeading eyebrow="Good to know" title="Questions, answered." className="mb-10" index="03" />
            <Accordion items={serviceFaqs} defaultOpen={0} />
          </div>
          <Reveal className="flex flex-col justify-center rounded-[3px] border border-fg/12 bg-bg-elevated p-10">
            <p className="eyebrow mb-4">Ready when you are</p>
            <h3 className="font-display text-4xl">{t.name}</h3>
            <div className="mt-6 flex items-baseline gap-4">
              <span className="font-display text-5xl text-accent">{formatPrice(t.price)}</span>
              <span className="text-muted">{formatDuration(t.duration)}</span>
            </div>
            <p className="mt-6 text-muted">
              Includes a bespoke consultation. Members enjoy priority booking and
              preferred rates.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/booking?service=${t.slug}`} cursor="booking">
                Book this treatment
              </Button>
              <Button href="/pricing" variant="outline" magnetic={false}>
                See all pricing
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-fg/10 py-section">
          <div className="edge">
            <SectionHeading eyebrow="Complete the ritual" title="You may also love." className="mb-12" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
              {related.map((r) => (
                <Reveal key={r.id}>
                  <TreatmentCard t={r} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
