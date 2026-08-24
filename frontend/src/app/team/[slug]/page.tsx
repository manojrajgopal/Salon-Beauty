import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getExpert, experts, treatments } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import TreatmentCard from "@/components/ui/TreatmentCard";
import Button from "@/components/ui/Button";
import { img } from "@/lib/images";

export function generateStaticParams() {
  return experts.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const e = getExpert(slug);
  if (!e) return { title: "Expert" };
  return { title: e.name, description: `${e.role} — ${e.specialty}. ${e.experience} years of craft at Maison Luméa.` };
}

export default async function ExpertPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const expert = getExpert(slug);
  if (!expert) notFound();

  const theirTreatments = treatments.filter((t) => t.expertId === expert.id);

  return (
    <>
      {/* Split hero */}
      <section className="edge grid min-h-[92svh] items-center gap-12 pt-32 lg:grid-cols-2">
        <div>
          <Link href="/team" className="link-underline mb-10 inline-block text-sm uppercase tracking-widest2 text-muted">
            ← All experts
          </Link>
          <p className="eyebrow mb-6">{expert.role}</p>
          <h1 className="font-display display-hero text-balance">
            <RevealText text={expert.name} />
          </h1>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-muted">
            <span>{expert.specialty}</span>
            <span className="text-subtle">·</span>
            <span>{expert.experience} years</span>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <Button href={`/booking?expert=${expert.slug}`} cursor="booking">
              Book with {expert.name.split(" ")[0]}
            </Button>
          </Reveal>
        </div>
        <Reveal variant="scale" className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-surface">
          <Image src={expert.portrait} alt={expert.name} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </Reveal>
      </section>

      {/* Philosophy quote */}
      <section className="theme-dark bg-bg py-section text-center text-fg">
        <div className="edge">
          <p className="eyebrow mb-8">The philosophy</p>
          <blockquote className="mx-auto max-w-4xl font-display text-[clamp(2rem,5vw,4rem)] leading-[1.12] text-balance">
            “{expert.philosophy}”
          </blockquote>
        </div>
      </section>

      {/* Bio + credentials */}
      <section className="edge py-section">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow mb-8">The story</p>
            <p className="font-display text-2xl leading-relaxed text-fg md:text-3xl">{expert.bio}</p>
          </div>
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="mb-5 text-xs uppercase tracking-widest2 text-subtle">Certifications</h3>
              <ul className="flex flex-col gap-3">
                {expert.certifications.map((c) => (
                  <li key={c} className="flex items-start gap-3 border-t border-fg/10 pt-3 text-muted">
                    <span className="text-accent">✦</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-5 text-xs uppercase tracking-widest2 text-subtle">Follow</h3>
              <div className="flex flex-wrap gap-4">
                {expert.socials.map((s) => (
                  <a key={s.label} href={s.href} className="link-underline text-muted hover:text-fg">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Their treatments */}
      {theirTreatments.length > 0 && (
        <section className="border-t border-fg/10 py-section">
          <div className="edge">
            <p className="eyebrow mb-12">Book {expert.name.split(" ")[0]} for</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
              {theirTreatments.map((t) => (
                <Reveal key={t.id}>
                  <TreatmentCard t={t} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
